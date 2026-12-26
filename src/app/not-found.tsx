import Link from "next/link";
import { SAMPLE_STAY_ID } from "@/infrastructure/reviews/seed";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
      <p className="text-5xl font-extrabold text-subtle">۴۰۴</p>
      <h1 className="mt-4 text-xl font-bold">این صفحه پیدا نشد</h1>
      <p className="mt-2 leading-7 text-muted">
        این نمونه فقط صفحه دیدگاه‌های مهمانان را دارد و بقیه بخش‌های سایت ساخته نشده‌اند.
      </p>
      <Link
        href={`/stays/${SAMPLE_STAY_ID}/reviews`}
        className="mt-8 rounded-xl border border-line px-5 py-2.5 text-sm font-medium hover:bg-surface-2"
      >
        رفتن به دیدگاه‌های مهمانان
      </Link>
    </main>
  );
}
