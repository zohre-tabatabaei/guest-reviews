import { ReviewNotFoundError } from "@/application/reviews/toggle-helpful";
import { useCases } from "@/infrastructure/container";

export async function POST(request: Request, context: RouteContext<"/api/reviews/[reviewId]/helpful">) {
  const { reviewId } = await context.params;
  const body: unknown = await request.json().catch(() => null);
  const vote = (body as { vote?: unknown } | null)?.vote;

  if (vote !== "up" && vote !== "down") {
    return Response.json({ error: "invalid_vote" }, { status: 400 });
  }

  try {
    return Response.json(await useCases.toggleHelpful.execute({ reviewId, vote }));
  } catch (error) {
    if (error instanceof ReviewNotFoundError) {
      return Response.json({ error: "review_not_found" }, { status: 404 });
    }
    throw error;
  }
}
