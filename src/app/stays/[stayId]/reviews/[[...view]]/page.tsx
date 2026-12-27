import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FIRST_PAGE_SIZE, NEXT_PAGE_SIZE } from "@/application/reviews/list-reviews";
import { parseReviewPath, type ReviewView } from "@/application/reviews/parse-query";
import type { Stay } from "@/domain/stays/stay";
import { useCases } from "@/infrastructure/container";
import { AdSlot } from "@/ui/reviews/ad-slot";
import { EmptyState } from "@/ui/reviews/empty-state";
import { PromoBanner } from "@/ui/reviews/promo-banner";
import { MobileExtras } from "@/ui/reviews/mobile-extras";
import { RatingSummaryCard } from "@/ui/reviews/rating-summary-card";
import { ReviewFeed } from "@/ui/reviews/review-feed";
import { ReviewToolbar } from "@/ui/reviews/review-toolbar";
import { ReviewsSkeleton } from "@/ui/reviews/reviews-skeleton";

type Props = PageProps<"/stays/[stayId]/reviews/[[...view]]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const stay = await useCases.getStay.execute((await params).stayId);
  return { title: stay ? `دیدگاه مهمانان ${stay.name}` : "اقامتگاه پیدا نشد" };
}

export default async function ReviewsPage({ params }: Props) {
  // The address and the stay are checked before the streamed part. Once streaming has started the
  // 200 status is already sent, so a notFound() inside <Suspense> would show the page but not a 404.
  const { stayId, view: segments } = await params;
  const view = parseReviewPath(segments);
  if (!view) notFound();
  const stay = await useCases.getStay.execute(stayId);
  if (!stay) notFound();

  return (
    <main className="mx-auto max-w-328 px-4 pt-6 pb-20 sm:px-6 lg:px-8 lg:pt-10">
      <Suspense fallback={<ReviewsSkeleton />}>
        <ReviewsContent stay={stay} view={view} />
      </Suspense>
    </main>
  );
}

async function ReviewsContent({ stay, view }: { stay: Stay; view: ReviewView }) {
  const stayId = stay.id;
  const { filter, sort } = view;

  const [summary, firstPage] = await Promise.all([
    useCases.getRatingSummary.execute(stayId),
    useCases.listReviews.execute({ stayId, filter, sort, offset: 0, limit: FIRST_PAGE_SIZE }),
  ]);

  return (
    // On wide screens both columns share two rows through subgrid: the title lines up with the
    // filter bar, and the rating card starts level with the first review.
    <div className="grid gap-x-8 gap-y-6 lg:grid-cols-[384px_minmax(0,1fr)]">
      <div className="flex flex-col gap-5 lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-y-6">
        <div className="lg:self-end">
          <p className="text-[13px] text-muted">{stay.name}</p>
          <h1 className="mt-2 text-2xl font-extrabold">تجربه و دیدگاه مهمانان</h1>
        </div>
        <div className="flex flex-col gap-3 lg:gap-8">
          <RatingSummaryCard summary={summary} />
          <MobileExtras className="lg:hidden" />
          <PromoBanner className="hidden lg:flex" />
          <AdSlot className="hidden lg:flex" />
        </div>
      </div>

      <section aria-label="دیدگاه‌ها" className="min-w-0 lg:row-span-2 lg:grid lg:grid-rows-subgrid">
        <div className="contents lg:block lg:self-end">
          <ReviewToolbar stayId={stayId} filter={filter} sort={sort} total={firstPage.total} />
        </div>
        <div className="min-w-0">
          {firstPage.total === 0 ? (
            <EmptyState stayId={stayId} sort={sort} filtered={filter !== "all"} />
          ) : (
            <ReviewFeed
              key={`${filter}:${sort}`}
              stayId={stayId}
              filter={filter}
              sort={sort}
              initialPage={firstPage}
              nextPageSize={NEXT_PAGE_SIZE}
            />
          )}
        </div>
      </section>
    </div>
  );
}
