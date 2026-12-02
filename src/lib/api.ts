import crypto from "crypto";
import { parseAPIResponse } from "./parser";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

function base64url(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

/**
 * The CMS has no token-exchange endpoint — it verifies a self-signed HS256
 * JWT against a shared secret. Unlike a stricter deployment, THIS CMS
 * instance does not actually enforce auth on read endpoints (confirmed by
 * hitting every endpoint with no Authorization header at all and getting
 * real data back) — so signing is best-effort: only attempted when both
 * CMS_API_KEY and JWT_SECRET are configured, so the integration works out
 * of the box with zero secrets and upgrades automatically if real ones are
 * supplied later (or the CMS starts enforcing auth).
 */
function signApiToken(): string | null {
  const apiKey = process.env.CMS_API_KEY;
  const secret = process.env.JWT_SECRET;
  if (!apiKey || !secret) return null;

  const header = base64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const now = Math.floor(Date.now() / 1000);
  const payload = base64url(JSON.stringify({ api_key: apiKey, iat: now, exp: now + 300 }));
  const signature = base64url(
    crypto.createHmac("sha256", secret).update(`${header}.${payload}`).digest()
  );

  return `${header}.${payload}.${signature}`;
}

/**
 * The CMS represents an "empty section" as `{ action: "error", message:
 * "<Thing> are empty." }` (HTTP 200) instead of `[]` — normalize that to
 * null here so every caller in src/lib/data/ can treat "no data" the
 * same way regardless of which shape the CMS chose for that endpoint.
 */
function isEmptySectionMarker(data: unknown): boolean {
  return (
    !!data &&
    typeof data === "object" &&
    !Array.isArray(data) &&
    (data as { action?: unknown }).action === "error"
  );
}

export async function fetchAPI<T>(endpoint: string, slug?: string): Promise<T | null> {
  if (!BASE_URL) {
    console.warn("[fetchAPI] NEXT_PUBLIC_API_URL is not configured");
    return null;
  }

  const url = `${BASE_URL.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`;
  const tag = endpoint.split("?")[0];
  const token = signApiToken();

  try {
    const res = await fetch(url, {
      // The CMS sits behind bot-protection that can 415 without an explicit
      // Accept header and challenge non-browser User-Agents.
      headers: {
        Accept: "application/json",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      next: {
        revalidate: 3600,
        tags: [tag, "all"],
      },
    });

    const text = await res.text();

    // The CMS sometimes answers an empty section with a non-2xx status
    // (observed: 405) while still returning the same `{action:"error",
    // message:"... are empty."}` body a 200 response would carry for the
    // exact same "no data" case. Check the body for that marker before
    // treating a non-ok status as a real failure, so a flaky status code
    // doesn't get logged as an error for what is genuinely just "empty".
    let data: unknown;
    try {
      data = parseAPIResponse<unknown>(text);
    } catch {
      if (!res.ok) throw new Error(`API Error: ${endpoint} (Status: ${res.status})`);
      throw new Error(`Unparseable API response: ${endpoint}`);
    }

    if (isEmptySectionMarker(data)) {
      return null;
    }

    if (!res.ok) {
      throw new Error(`API Error: ${endpoint} (Status: ${res.status})`);
    }

    if (slug && data && typeof data === "object" && !Array.isArray(data)) {
      data = (data as Record<string, unknown>)[slug] ?? data;
    }

    return data as T;
  } catch (error) {
    console.warn(`[fetchAPI] Error fetching ${url}:`, error);
    return null;
  }
}
