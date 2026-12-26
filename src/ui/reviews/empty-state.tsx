import Link from "next/link";
import type { ReviewSort } from "@/domain/reviews/review-query";
import { reviewsHref } from "@/lib/review-urls";

export function EmptyState({ stayId, sort, filtered }: { stayId: string; sort: ReviewSort; filtered: boolean }) {
  return (
    <div className="mt-6 rounded-2xl lg:mt-0 border border-dashed border-line px-6 py-14 text-center">
      <p className="font-bold">{filtered ? "دیدگاهی با این فیلتر پیدا نشد" : "هنوز دیدگاهی ثبت نشده است"}</p>
      <p className="mt-2 text-sm text-muted">
        {filtered ? "فیلتر دیگری را امتحان کنید." : "اولین نفری باشید که تجربه اقامتش را می‌نویسد."}
      </p>
      {filtered && (
        <Link
          href={reviewsHref(stayId, "all", sort)}
          scroll={false}
          className="mt-5 inline-block rounded-lg border border-line px-4 py-2 text-sm hover:bg-surface-2"
        >
          نمایش همه دیدگاه‌ها
        </Link>
      )}
    </div>
  );
}
