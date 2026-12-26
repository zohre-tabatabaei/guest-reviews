import { NextResponse, type NextRequest } from "next/server";
import { isReviewFilter } from "@/domain/reviews/review-query";

// Addresses from before the filter moved into the path (/reviews?filter=photos) are sent on to
// the new form (/reviews/photos), so links that were shared earlier still work. The sort is kept.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const filter = url.searchParams.get("filter");
  if (filter === null) return NextResponse.next();

  url.searchParams.delete("filter");
  if (isReviewFilter(filter) && filter !== "all") url.pathname = `${url.pathname}/${filter}`;
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: "/stays/:stayId/reviews",
};
