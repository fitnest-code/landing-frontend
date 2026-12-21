import { LANDING_API } from "@/lib/api/landing-origin";

/** Exactly what the browser needs. Everything else is read on the server. */
const READS = /^(?:goals|(?:gyms|stores)(?:\/(?:filters|places|[1-9][0-9]{0,17}))?)$/;
const FORMS = new Set(["contact-messages", "partner-applications", "bmi-requests"]);
const MAX_BODY_BYTES = 32 * 1024;

type RouteContext = { params: Promise<{ path: string[] }> };

const refuse = (status: number) => Response.json({ message: "Request refused" }, { status });

/** Limits for forms are in the gateway. */
async function forward(path: string, init: RequestInit) {
  let answer: Response;
  try {
    answer = await fetch(`${LANDING_API}/${path}`, {
      ...init,
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    return refuse(502);
  }
  const headers = new Headers();
  for (const name of ["content-type", "cache-control", "retry-after"]) {
    const value = answer.headers.get(name);
    if (value) headers.set(name, value);
  }
  return new Response(answer.body, { status: answer.status, headers });
}

export async function GET(request: Request, { params }: RouteContext) {
  const path = (await params).path.join("/");
  return READS.test(path) ? forward(path + new URL(request.url).search, {}) : refuse(404);
}

export async function POST(request: Request, { params }: RouteContext) {
  const path = (await params).path.join("/");
  if (!FORMS.has(path)) return refuse(404);
  // Another website cannot send JSON here without the browser asking first, and that is never allowed.
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.startsWith("application/json")) return refuse(415);
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return refuse(413);
  const body = await request.arrayBuffer();
  if (body.byteLength > MAX_BODY_BYTES) return refuse(413);

  const headers = new Headers({
    "Content-Type": contentType,
    "X-FitNest-Landing-Key": process.env.LANDING_API_KEY?.trim() ?? "",
  });
  // Cloudflare sets it. X-Forwarded-For only has the address of our own server, the same for everyone.
  const visitor = request.headers.get("cf-connecting-ip");
  if (visitor) headers.set("X-FitNest-Visitor-IP", visitor);
  return forward(path, { method: "POST", headers, body });
}
