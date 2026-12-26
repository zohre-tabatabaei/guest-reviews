"use client";

import { PencilIcon } from "@/ui/common/icons";
import { useToast } from "@/ui/common/toast";
import { SIGN_IN_REQUIRED } from "@/ui/header/header-actions";

export function WriteReviewButton() {
  const toast = useToast();
  return (
    <button
      type="button"
      onClick={() => toast(SIGN_IN_REQUIRED)}
      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-star text-sm font-bold text-on-star transition-[filter] hover:brightness-95"
    >
      ثبت نظر
      <PencilIcon size={16} />
    </button>
  );
}
