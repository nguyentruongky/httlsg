import { addTiming } from "./performance";
import pg, { type PoolClient } from "pg";
import { attachDatabasePool } from "@vercel/functions";
import {
  logDatabaseFailure,
  type DatabasePoolSnapshot,
} from "./database-errors";
pg.types.setTypeParser(1082, (value) => value);
// No connections are opened during build; DATABASE_URL is server-only.
const shared = globalThis as typeof globalThis & { churchPool?: pg.Pool };
function setting(name: string, fallback: number, maximum: number) {
  const value = Number(process.env[name]);
  return Number.isInteger(value) && value > 0 && value <= maximum
    ? value
    : fallback;
}
export function pool() {
  if (!process.env.DATABASE_URL)
    throw Object.assign(new Error("DATABASE_URL is required"), {
      code: "DATABASE_URL_MISSING",
    });
  if (shared.churchPool) return shared.churchPool;
  const onVercel = process.env.VERCEL === "1";
  const created = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    options: "-c timezone=Asia/Ho_Chi_Minh",
    max: setting("DB_POOL_MAX", onVercel ? 2 : 10, 50),
    connectionTimeoutMillis: setting("DB_CONNECT_TIMEOUT_MS", 5000, 60000),
    idleTimeoutMillis: setting(
      "DB_IDLE_TIMEOUT_MS",
      onVercel ? 5000 : 60000,
      300000,
    ),
  });
  created.on("error", (error) =>
    logDatabaseFailure(error, "pool-idle", databasePoolSnapshot()),
  );
  if (onVercel) attachDatabasePool(created);
  shared.churchPool = created;
  return created;
}

export function databasePoolSnapshot(): DatabasePoolSnapshot | undefined {
  const current = shared.churchPool;
  return current
    ? {
        max: current.options.max ?? 10,
        total: current.totalCount,
        idle: current.idleCount,
        waiting: current.waitingCount,
      }
    : undefined;
}
export async function transaction<T>(
  fn: (db: PoolClient) => Promise<T>,
  advisoryWriteLock = false,
) {
  const started = performance.now();
  const connection = await pool()
    .connect()
    .catch((error: unknown) => {
      logDatabaseFailure(error, "pool-acquire", databasePoolSnapshot());
      throw error;
    })
    .finally(() => addTiming("pool", performance.now() - started));
  const db = new Proxy(connection, {
    get(target, property) {
      if (property === "query")
        return (...args: unknown[]) => {
          const started = performance.now();
          const result = Reflect.apply(target.query, target, args);
          if (result && typeof result.finally === "function")
            return result.finally(() =>
              addTiming("sql", performance.now() - started),
            );
          return result;
        };
      const value = Reflect.get(target, property);
      return typeof value === "function" ? value.bind(target) : value;
    },
  });
  let discard = false;
  try {
    // Both commands are static; send them together to avoid an extra remote RTT.
    await db.query(
      advisoryWriteLock
        ? "BEGIN; SELECT pg_advisory_xact_lock(74298331)"
        : "BEGIN",
    );
    const value = await fn(db);
    await db.query("COMMIT");
    return value;
  } catch (error) {
    try {
      await db.query("ROLLBACK");
    } catch {
      // Preserve the original failure and remove a broken client from the pool.
      discard = true;
    }
    throw error;
  } finally {
    connection.release(discard);
  }
}
export type DB = Pick<PoolClient, "query">;
