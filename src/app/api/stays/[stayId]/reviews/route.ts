import type { NextRequest } from "next/server";
import { NEXT_PAGE_SIZE } from "@/application/reviews/list-reviews";
import { parseReviewFilter, parseReviewSort } from "@/application/reviews/parse-query";
import { useCases } from "@/infrastructure/container";

export async function GET(request: NextRequest, context: RouteContext<"/api/stays/[stayId]/reviews">) {
  const { stayId } = await context.params;
  const query = request.nextUrl.searchParams;

  const stay = await useCases.getStay.execute(stayId);
  if (!stay) return Response.json({ error: "stay_not_found" }, { status: 404 });

  const page = await useCases.listReviews.execute({
    stayId,
    filter: parseReviewFilter(query.get("filter")),
    sort: parseReviewSort(query.get("sort")),
    offset: Number(query.get("offset") ?? 0),
    limit: Number(query.get("limit") ?? NEXT_PAGE_SIZE),
  });

  return Response.json(page, { headers: { "Cache-Control": "no-store" } });
}
