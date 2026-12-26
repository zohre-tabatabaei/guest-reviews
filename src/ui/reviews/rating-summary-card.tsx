import type { RatingSummaryDto } from "@/application/reviews/get-rating-summary";
import { formatRating, toPersianDigits } from "@/lib/format";
import { Stars } from "@/ui/common/stars";
import { CRITERION_LABELS } from "./labels";
import { WriteReviewButton } from "./write-review-button";

export function RatingSummaryCard({ summary }: { summary: RatingSummaryDto }) {
  return (
    <section aria-labelledby="rating-summary-title" className="rounded-2xl border border-line bg-summary p-6">
      <h2 id="rating-summary-title" className="sr-only">
        خلاصه امتیازها
      </h2>

      <div>
        <div className="flex items-center gap-4">
          <p className="text-[44px] leading-none font-extrabold tracking-tight">
            {formatRating(summary.average)}
          </p>
          <div className="flex flex-col gap-1.5">
            <Stars rating={summary.average} size={15} />
            <p className="text-xs text-muted">از {toPersianDigits(summary.count)} دیدگاه مهمانان</p>
          </div>
        </div>

        <ul className="mt-6 space-y-2.5">
          {summary.distribution.map(({ stars, count }) => (
            <li key={stars} className="flex items-center gap-4 text-xs text-muted">
              <span className="w-11 shrink-0">{toPersianDigits(stars)} ستاره</span>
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

      <dl className="mt-6 grid gap-y-4 border-t border-line pt-6 text-sm">
        {summary.criteria.map(({ criterion, average }) => (
          <div key={criterion} className="flex items-center justify-between">
            <dt className="text-muted">{CRITERION_LABELS[criterion]}</dt>
            <dd className="font-bold">{formatRating(average)}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 border-t border-line pt-6">
        <WriteReviewButton />
        <p className="mt-3 text-center text-xs text-muted">ویژه مهمانانی که اینجا اقامت داشته‌اند</p>
      </div>
    </section>
  );
}
