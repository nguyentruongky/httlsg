import { isIP } from "node:net";

/** Only trust geo headers supplied by the deployment proxy, never a request body. */
export function publicRequestLocation(request: Request) {
  const rawIp = (request.headers.get("x-forwarded-for") ?? "")
    .split(",")[0]
    .trim();
  const clientIp = isIP(rawIp) ? rawIp : null;
  const text = (name: string) => {
    if (process.env.VERCEL !== "1") return null;
    const raw = request.headers.get(name);
    if (!raw) return null;
    try {
      return decodeURIComponent(raw).trim().slice(0, 200) || null;
    } catch {
      return null;
    }
  };
  const coordinate = (name: string, limit: number) => {
    const raw = text(name);
    if (!raw) return null;
    const value = Number(raw);
    return Number.isFinite(value) && Math.abs(value) <= limit ? value : null;
  };
  return {
    clientIp,
    city: text("x-vercel-ip-city"),
    region: text("x-vercel-ip-country-region"),
    country: text("x-vercel-ip-country"),
    latitude: coordinate("x-vercel-ip-latitude", 90),
    longitude: coordinate("x-vercel-ip-longitude", 180),
  };
}
export type PublicRequestLocation = ReturnType<typeof publicRequestLocation>;
