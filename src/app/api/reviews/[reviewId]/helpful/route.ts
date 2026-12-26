import type { NextRequest } from "next/server";
import { ReviewNotFoundError } from "@/application/reviews/toggle-helpful";
import { useCases, voteLimiter } from "@/infrastructure/container";
import { clientAddress, isSameSiteJson, readVisitorId, visitorCookie } from "../../../_shared/request-guards";

export async function POST(request: NextRequest, context: RouteContext<"/api/reviews/[reviewId]/helpful">) {
  if (!isSameSiteJson(request)) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }
  if (!voteLimiter.allow(clientAddress(request))) {
    return Response.json({ error: "too_many_requests" }, { status: 429, headers: { "Retry-After": "60" } });
  }

  const { reviewId } = await context.params;
  const body: unknown = await request.json().catch(() => null);
  const vote = (body as { vote?: unknown } | null)?.vote;

  if (vote !== "up" && vote !== "down") {
    return Response.json({ error: "invalid_vote" }, { status: 400 });
  }

  const knownVisitor = readVisitorId(request);
  const voterId = knownVisitor ?? crypto.randomUUID();

  try {
    const response = Response.json(await useCases.toggleHelpful.execute({ reviewId, voterId, vote }));
    if (!knownVisitor) {
      const cookie = visitorCookie(voterId, request);
      response.headers.append(
        "Set-Cookie",
        `${cookie.name}=${cookie.value}; Path=${cookie.path}; Max-Age=${cookie.maxAge}; HttpOnly; SameSite=Lax${cookie.secure ? "; Secure" : ""}`,
      );
    }
    return response;
  } catch (error) {
    if (error instanceof ReviewNotFoundError) {
      return Response.json({ error: "review_not_found" }, { status: 404 });
    }
    throw error;
  }
}
