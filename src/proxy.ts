import { NextResponse, type NextRequest } from "next/server";
import { parseReviewPath } from "@/application/reviews/parse-query";
import { isReviewFilter, isReviewSort } from "@/domain/reviews/review-query";
import { reviewsHref } from "@/lib/review-urls";

// Older addresses kept the filter and the sort in the query (/reviews?filter=photos&sort=newest).
// They are sent on to the path form (/reviews/photos/newest), so links shared earlier still work.
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const filter = searchParams.get("filter");
  const sort = searchParams.get("sort");
  if (filter === null && sort === null) return NextResponse.next();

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

export const config = {
  matcher: ["/stays/:stayId/reviews", "/stays/:stayId/reviews/:path*"],
};
