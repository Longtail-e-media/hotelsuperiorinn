import { NextRequest, NextResponse } from "next/server";
import { revalidateTag, revalidatePath } from "next/cache";
import crypto from "crypto";

// Called by the PHP CMS (sendWebhookEvent in backend/includes/functions.php) after every admin save:
//   POST  header  X-Webhook-Signature: sha256=<HMAC-SHA256 of the raw body, key = WEBHOOK_SECRET>
//   body  { event, action, table, modules: ["slideshow", ...], source, timestamp }
// `modules` are the CMS endpoint names, which are also the fetch tags set in src/lib/api.ts.
export async function POST(req: NextRequest) {
  const secret = process.env.WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook secret not configured" }, { status: 500 });

  const rawBody = await req.text();
  const signature = req.headers.get("x-webhook-signature") ?? "";
  const expected = `sha256=${crypto.createHmac("sha256", secret).update(rawBody).digest("hex")}`;
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let payload: { modules?: unknown; action?: string; table?: string };
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const modules = Array.isArray(payload.modules) ? payload.modules.filter((m): m is string => typeof m === "string") : [];
  // { expire: 0 }: an external webhook cannot use updateTag, so drop the cached data immediately.
  modules.forEach((tag) => revalidateTag(tag, { expire: 0 }));
  revalidateTag("all", { expire: 0 }); // every fetchAPI call also carries the "all" tag
  revalidatePath("/", "layout");

  return NextResponse.json({ success: true, action: payload.action, table: payload.table, modules });
}
