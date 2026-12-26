import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FIRST_PAGE_SIZE, NEXT_PAGE_SIZE } from "@/application/reviews/list-reviews";
import { parseFilterSegments, parseReviewSort } from "@/application/reviews/parse-query";
import { useCases } from "@/infrastructure/container";
import { AdSlot } from "@/ui/reviews/ad-slot";
import { EmptyState } from "@/ui/reviews/empty-state";
import { PromoBanner } from "@/ui/reviews/promo-banner";
import { MobileExtras } from "@/ui/reviews/mobile-extras";
import { RatingSummaryCard } from "@/ui/reviews/rating-summary-card";
import { ReviewFeed } from "@/ui/reviews/review-feed";
import { ReviewToolbar } from "@/ui/reviews/review-toolbar";
import { ReviewsSkeleton } from "@/ui/reviews/reviews-skeleton";

type Props = PageProps<"/stays/[stayId]/reviews/[[...filter]]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const stay = await useCases.getStay.execute((await params).stayId);
  return { title: stay ? `دیدگاه مهمانان ${stay.name}` : "اقامتگاه پیدا نشد" };
}

export default function ReviewsPage({ params, searchParams }: Props) {
  return (
    <main className="mx-auto max-w-328 px-4 pt-6 pb-20 sm:px-6 lg:px-8 lg:pt-10">
      <Suspense fallback={<ReviewsSkeleton />}>
        <ReviewsContent params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function ReviewsContent({ params, searchParams }: Props) {
  const { stayId, filter: segments } = await params;
  const filter = parseFilterSegments(segments);
  if (!filter) notFound();
  const sort = parseReviewSort((await searchParams).sort);

  const stay = await useCases.getStay.execute(stayId);
  if (!stay) notFound();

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
