"use client";

import { useState } from "react";
import type { ReviewDto } from "@/application/reviews/review-dto";
import { RATING_CRITERIA } from "@/domain/reviews/review";
import { formatDate, formatRating, toPersianDigits } from "@/lib/format";
import { CheckCircleIcon } from "@/ui/common/icons";
import { Stars } from "@/ui/common/stars";
import { Avatar } from "./avatar";
import { HostReply } from "./host-reply";
import { CRITERION_LABELS } from "./labels";
import { PhotoGallery } from "./photo-gallery";
import { ReviewActions } from "./review-actions";

export function ReviewCard({ review }: { review: ReviewDto }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const detailsId = `${review.id}-details`;

  return (
    <article
      id={review.id}
      aria-labelledby={`${review.id}-author`}
      className="scroll-mt-6 rounded-2xl border border-line bg-surface p-4 sm:p-6"
    >
      <header className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <Avatar name={review.author.name} src={review.author.avatarUrl} />
          <div>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span id={`${review.id}-author`} className="font-bold">
                {review.author.name}
              </span>
              {review.verifiedStay && (
                <span className="flex items-center gap-1 text-xs text-success">
                  <CheckCircleIcon size={15} />
                  اقامت تأییدشده
                </span>
              )}
            </p>
            <time dateTime={review.createdAt} className="mt-1 block text-xs text-muted">
              {formatDate(review.createdAt)}
            </time>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 pt-1">
          <span aria-hidden="true" className="text-sm font-bold">
            {formatRating(review.rating)}
          </span>
          <Stars rating={review.rating} size={13} />
        </div>
      </header>

      <p className="mt-4 text-[15px] leading-8">{review.body}</p>

      {review.tags.length > 0 && (
        <ul aria-label="برچسب‌ها" className="mt-4 flex flex-wrap gap-2">
          {review.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-surface-2 px-3 py-1 text-xs text-muted">
              {tag}
            </li>
          ))}
        </ul>
      )}

      {review.photos.length > 0 && <PhotoGallery photos={review.photos} author={review.author.name} />}

      {review.hostReply && <HostReply body={review.hostReply.body} createdAt={review.hostReply.createdAt} />}

      <ReviewActions
        reviewId={review.id}
        helpfulCount={review.helpfulCount}
        detailsId={detailsId}
        detailsOpen={detailsOpen}
        onToggleDetails={() => setDetailsOpen((open) => !open)}
      />

      <dl
        id={detailsId}
        hidden={!detailsOpen}
        className="mt-4 grid gap-x-8 gap-y-3 rounded-xl bg-surface-2/60 p-4 text-sm sm:grid-cols-2"
      >
        {RATING_CRITERIA.map((criterion) => (
          <div key={criterion} className="flex items-center justify-between gap-3">
            <dt className="text-muted">{CRITERION_LABELS[criterion]}</dt>
            <dd className="flex items-center gap-2">
              <Stars rating={review.scores[criterion]} size={12} />
              <span className="w-6 text-left font-bold">{toPersianDigits(review.scores[criterion])}</span>
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
