import { HttpError } from "../http";

type Waiter = { start: () => void };
type Capacity = { active: number; waiting: Set<Waiter> };
const shared = globalThis as typeof globalThis & {
  publicElectionCapacity?: Capacity;
};
const capacity = (shared.publicElectionCapacity ??= {
  active: 0,
  waiting: new Set<Waiter>(),
});

function setting(name: string, fallback: number, maximum: number) {
  const value = Number(process.env[name]);
  return Number.isInteger(value) && value > 0 && value <= maximum
    ? value
    : fallback;
}

export const publicElectionBusy = () =>
  new HttpError(
    503,
    "Có nhiều người đang tham gia. Hệ thống sẽ thử lại, vui lòng giữ trang đang mở.",
    "PUBLIC_BUSY",
    { retryAfterSeconds: 1 },
  );

/** Bound database demand per instance; overload is retryable, never a receipt. */
export async function withPublicElectionCapacity<T>(
  run: () => Promise<T>,
  signal: AbortSignal,
): Promise<T> {
  const maximum = setting("PUBLIC_ELECTION_CONCURRENCY", 32, 200);
  if (signal.aborted) throw publicElectionBusy();
  if (capacity.active >= maximum) {
    if (
      capacity.waiting.size >= setting("PUBLIC_ELECTION_QUEUE_SIZE", 256, 3000)
    )
      throw publicElectionBusy();
    await new Promise<void>((resolve, reject) => {
      const waiter: Waiter = { start };
      const timer = setTimeout(
        cancel,
        setting("PUBLIC_ELECTION_QUEUE_WAIT_MS", 1500, 10000),
      );
      function cleanup() {
        clearTimeout(timer);
        signal.removeEventListener("abort", cancel);
        capacity.waiting.delete(waiter);
      }
      function cancel() {
        cleanup();
        reject(publicElectionBusy());
      }
      function start() {
        cleanup();
        capacity.active++;
        resolve();
      }
      capacity.waiting.add(waiter);
      signal.addEventListener("abort", cancel, { once: true });
    });
  } else capacity.active++;

  try {
    if (signal.aborted) throw publicElectionBusy();
    return await run();
  } finally {
    capacity.active--;
    capacity.waiting.values().next().value?.start();
  }
}
