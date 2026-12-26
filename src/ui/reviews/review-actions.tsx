"use client";

import { useState, useSyncExternalStore } from "react";
import { toPersianDigits } from "@/lib/format";
import { Dropdown, dropdownItemClass } from "@/ui/common/dropdown";
import { ChevronDownIcon, FlagIcon, LinkIcon, MoreIcon, ReplyIcon, ThumbUpIcon } from "@/ui/common/icons";
import { useToast } from "@/ui/common/toast";
import { SIGN_IN_REQUIRED } from "@/ui/header/header-actions";
import { helpfulVotes } from "./helpful-votes";

interface ReviewActionsProps {
  reviewId: string;
  helpfulCount: number;
  detailsId: string;
  detailsOpen: boolean;
  onToggleDetails: () => void;
}

const actionClass = "flex items-center gap-1.5 rounded-lg px-1.5 py-1 text-[13px] whitespace-nowrap text-muted hover:text-ink";

export function ReviewActions({ reviewId, helpfulCount, detailsId, detailsOpen, onToggleDetails }: ReviewActionsProps) {
  const toast = useToast();

  const copyLink = async () => {
    const url = `${location.origin}${location.pathname}${location.search}#${reviewId}`;
    try {
      await navigator.clipboard.writeText(url);
      toast("لینک دیدگاه کپی شد.");
    } catch {
      toast("کپی لینک ممکن نشد.");
    }
  };

  return (
    <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-3">
      <div className="flex items-center gap-2 sm:gap-4">
        <HelpfulButton reviewId={reviewId} initialCount={helpfulCount} />
        <button type="button" onClick={() => toast(SIGN_IN_REQUIRED)} className={actionClass}>
          <ReplyIcon size={16} />
          پاسخ
        </button>
      </div>

      <div className="flex items-center gap-1 sm:gap-3">
        <button
          type="button"
          aria-expanded={detailsOpen}
          aria-controls={detailsId}
          onClick={onToggleDetails}
          className={actionClass}
        >
          جزئیات امتیاز
          <ChevronDownIcon size={14} className={`transition-transform ${detailsOpen ? "rotate-180" : ""}`} />
        </button>
        <Dropdown
          ariaLabel="گزینه‌های بیشتر"
          buttonClassName="flex size-8 items-center justify-center rounded-lg text-muted hover:bg-surface-2 hover:text-ink"
          panelClassName="left-0"
          label={<MoreIcon size={18} />}
        >
          {(close) => (
            <>
              <button type="button" className={dropdownItemClass} onClick={() => (close(), copyLink())}>
                <LinkIcon size={16} />
                کپی لینک دیدگاه
              </button>
              <button type="button" className={dropdownItemClass} onClick={() => (close(), toast(SIGN_IN_REQUIRED))}>
                <FlagIcon size={16} />
                گزارش دیدگاه
              </button>
            </>
          )}
        </Dropdown>
      </div>
    </div>
  );
}

function HelpfulButton({ reviewId, initialCount }: { reviewId: string; initialCount: number }) {
  const toast = useToast();
  const snapshot = useSyncExternalStore(helpfulVotes.subscribe, helpfulVotes.getSnapshot, helpfulVotes.getServerSnapshot);
  const voted = helpfulVotes.has(snapshot, reviewId);
  const [count, setCount] = useState(initialCount);
  const [busy, setBusy] = useState(false);

  const toggle = async () => {
    const vote = voted ? "down" : "up";
    const previous = count;

    // Optimistic: the click feels instant, and the server's number replaces ours when it arrives.
    setBusy(true);
    setCount(Math.max(0, count + (vote === "up" ? 1 : -1)));
    helpfulVotes.set(reviewId, !voted);

    try {
      const response = await fetch(`/api/reviews/${reviewId}/helpful`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vote }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = (await response.json()) as { helpfulCount: number; voted: boolean };
      // The server decides whether this visitor's vote counts; its answer replaces our guess.
      setCount(data.helpfulCount);
      helpfulVotes.set(reviewId, data.voted);
    } catch {
      setCount(previous);
      helpfulVotes.set(reviewId, voted);
      toast("ثبت رأی انجام نشد. دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      aria-pressed={voted}
      disabled={busy}
      onClick={toggle}
      className={`${actionClass} ${voted ? "text-ink" : ""} disabled:opacity-60`}
    >
      <ThumbUpIcon size={16} className={voted ? "fill-star stroke-ink" : ""} />
      مفید بود{" "}
      <span className="tabular-nums">{toPersianDigits(count)}</span>
    </button>
  );
}
