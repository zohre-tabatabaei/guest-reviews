import { NextResponse, type NextRequest } from "next/server";
import { parseReviewPath } from "@/application/reviews/parse-query";
import { isReviewFilter, isReviewSort } from "@/domain/reviews/review-query";
import { contentSecurityPolicy, createNonce } from "@/lib/content-security-policy";
import { reviewsHref } from "@/lib/review-urls";

const REVIEWS_PATH = /^\/stays\/[^/]+\/reviews(\/|$)/;

export function proxy(request: NextRequest) {
  return redirectOldReviewsAddress(request) ?? withNonce(request);
}

// Older addresses kept the filter and the sort in the query (/reviews?filter=photos&sort=newest).
// They are sent on to the path form (/reviews/photos/newest), so links shared earlier still work.
function redirectOldReviewsAddress(request: NextRequest): NextResponse | null {
  const { pathname, searchParams } = request.nextUrl;
  const filter = searchParams.get("filter");
  const sort = searchParams.get("sort");
  if (!REVIEWS_PATH.test(pathname) || (filter === null && sort === null)) return null;

  const [, stayId, , ...segments] = pathname.split("/").filter(Boolean);
  const current = parseReviewPath(segments) ?? { filter: "all", sort: "helpful" };
  // The id is used as it came in, still encoded: decoding could fail on a malformed address, and
  // an encoded "/" must stay encoded so the redirect cannot leave this path.
  const target = reviewsHref(
    stayId,
    isReviewFilter(filter) ? filter : current.filter,
    isReviewSort(sort) ? sort : current.sort,
  );
  return NextResponse.redirect(new URL(target, request.url), 308);
}

// A new nonce for every page request. Next.js reads it from the request's CSP header and puts it
// on its own scripts; the layout reads x-nonce for the two scripts it writes itself.
function withNonce(request: NextRequest): NextResponse {
  const nonce = createNonce();
  const policy = contentSecurityPolicy(nonce, process.env.NODE_ENV === "development");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", policy);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

export const config = {
  // Pages only: API responses, build files and images need no CSP.
  matcher: ["/((?!api/|_next/static|_next/image|icon.png|apple-icon.png|reviews/).*)"],
};
