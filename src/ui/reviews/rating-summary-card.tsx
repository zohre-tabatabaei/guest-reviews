import type { RatingSummaryDto } from "@/application/reviews/get-rating-summary";
import { formatRating, toPersianDigits } from "@/lib/format";
import { Stars } from "@/ui/common/stars";
import { CRITERION_LABELS } from "./labels";
import { WriteReviewButton } from "./write-review-button";

export function RatingSummaryCard({ summary }: { summary: RatingSummaryDto }) {
  return (
    <section aria-labelledby="rating-summary-title" className="rounded-2xl border border-line bg-summary p-5 lg:p-6">
      <h2 id="rating-summary-title" className="sr-only">
        خلاصه امتیازها
      </h2>

      {/* Phones: the average and the star bars sit side by side, which saves about a third of the card's height. */}
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 lg:block">
        <div className="flex flex-col gap-1.5 lg:flex-row lg:items-center lg:gap-4">
          <p className="text-[40px] leading-none font-extrabold tracking-tight lg:text-[44px]">
            {formatRating(summary.average)}
          </p>
          <div className="flex flex-col gap-1.5">
            <Stars rating={summary.average} size={15} />
            <p className="text-xs text-muted">از {toPersianDigits(summary.count)} دیدگاه مهمانان</p>
          </div>
        </div>

        <ul className="space-y-1.5 lg:mt-6 lg:space-y-2.5">
          {summary.distribution.map(({ stars, count }) => (
            <li key={stars} className="flex items-center gap-2 text-xs text-muted lg:gap-4">
              <span className="w-3 shrink-0 lg:w-11">
                {toPersianDigits(stars)}
                <span className="hidden lg:inline"> ستاره</span>
              </span>
              <span
                role="meter"
                aria-label={`${toPersianDigits(stars)} ستاره`}
                aria-valuemin={0}
                aria-valuemax={summary.count}
                aria-valuenow={count}
                aria-valuetext={`${toPersianDigits(count)} دیدگاه`}
                className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/[0.07]"
              >
                <span
                  className="block h-full rounded-full bg-star"
                  style={{ width: `${summary.count === 0 ? 0 : (count / summary.count) * 100}%` }}
                />
              </span>
              <span className="w-5 shrink-0 text-left">{toPersianDigits(count)}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Two columns on small screens keep the card short enough for the first review to show without scrolling. */}
      <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-2.5 border-t border-line pt-4 text-[13px] lg:mt-6 lg:grid-cols-1 lg:gap-y-4 lg:pt-6 lg:text-sm">
        {summary.criteria.map(({ criterion, average }) => (
          <div key={criterion} className="flex items-center justify-between">
            <dt className="text-muted">{CRITERION_LABELS[criterion]}</dt>
            <dd className="font-bold">{formatRating(average)}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 border-t border-line pt-4 lg:mt-6 lg:pt-6">
        <WriteReviewButton />
        <p className="mt-2.5 text-center text-xs text-muted lg:mt-3">ویژه مهمانانی که اینجا اقامت داشته‌اند</p>
      </div>
    </section>
  );
}
