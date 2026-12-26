import type { NextRequest } from "next/server";

// A page on another site can make the browser send a form to this API with the visitor's cookie
// (cross-site request forgery). Forms cannot send JSON, and browsers say where a request comes
// from, so a write is accepted only as JSON from this same site.
export function isSameSiteJson(request: NextRequest): boolean {
  const type = request.headers.get("content-type") ?? "";
  if (!type.toLowerCase().startsWith("application/json")) return false;

  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite) return fetchSite === "same-origin";

  // Older browsers send no Sec-Fetch-Site; for them the Origin header must match, when present.
  const origin = request.headers.get("origin");
  return origin === null || origin === request.nextUrl.origin;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// A random id in an HttpOnly cookie tells visitors apart without an account. Page scripts cannot
// read it, and anything that is not one of our ids is replaced.
export const VISITOR_COOKIE = "visitor";

export function readVisitorId(request: NextRequest): string | null {
  const value = request.cookies.get(VISITOR_COOKIE)?.value;
  return value && UUID.test(value) ? value : null;
}

export function visitorCookie(id: string, request: NextRequest) {
  return {
    name: VISITOR_COOKIE,
    value: id,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: request.nextUrl.protocol === "https:",
    path: "/api",
    maxAge: 60 * 60 * 24 * 365,
  };
}

export function clientAddress(request: NextRequest): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}
