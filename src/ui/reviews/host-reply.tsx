"use client";

import { useState } from "react";
import { formatDate } from "@/lib/format";
import { ChevronDownIcon, StorefrontIcon } from "@/ui/common/icons";

interface HostReplyProps {
  body: string;
  createdAt: string;
}

// Under the host-reply filter the replies are what the reader came for: always open, and they stand out.
export function HostReply({ body, createdAt }: HostReplyProps) {
  return <ReplyBox body={body} createdAt={createdAt} emphasized className="mt-4" />;
}

// Everywhere else a reply waits behind a button, so the reviews themselves stay easy to scan.
export function CollapsibleHostReply({ id, body, createdAt }: HostReplyProps & { id: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className="mt-5 flex items-center gap-1.5 text-[13px] font-medium text-ink hover:text-muted"
      >
        <StorefrontIcon size={16} />
        {open ? "پنهان کردن پاسخ میزبان" : "نمایش پاسخ میزبان"}
        <ChevronDownIcon size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <ReplyBox id={id} hidden={!open} body={body} createdAt={createdAt} className="mt-3" />
    </>
  );
}

interface ReplyBoxProps extends HostReplyProps {
  id?: string;
  hidden?: boolean;
  emphasized?: boolean;
  className: string;
}

function ReplyBox({ id, hidden, body, createdAt, emphasized = false, className }: ReplyBoxProps) {
  return (
    <div
      id={id}
      hidden={hidden}
      className={`rounded-xl border bg-surface-2/60 p-4 ${emphasized ? "border-ink/85" : "border-line"} ${className}`}
    >
      <p className="flex items-center gap-2 text-sm">
        <StorefrontIcon size={17} className="text-ink" />
        <span className="font-bold">پاسخ میزبان</span>
        <time dateTime={createdAt} className="text-xs text-muted">
          {formatDate(createdAt)}
        </time>
      </p>
      <p className={`mt-2 text-sm leading-7 ${emphasized ? "text-ink" : "text-muted"}`}>{body}</p>
    </div>
  );
}
