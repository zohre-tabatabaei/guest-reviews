import { formatDate } from "@/lib/format";
import { StorefrontIcon } from "@/ui/common/icons";

interface HostReplyProps {
  body: string;
  createdAt: string;
}

export function HostReply({ body, createdAt }: HostReplyProps) {
  return (
    <div className="mt-4 rounded-xl border border-line bg-surface-2/60 p-4">
      <p className="flex items-center gap-2 text-sm">
        <StorefrontIcon size={17} className="text-ink" />
        <span className="font-bold">پاسخ میزبان</span>
        <time dateTime={createdAt} className="text-xs text-muted">
          {formatDate(createdAt)}
        </time>
      </p>
      <p className="mt-2 text-sm leading-7 text-muted">{body}</p>
    </div>
  );
}
