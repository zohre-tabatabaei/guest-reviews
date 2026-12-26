import Image from "next/image";
import Link from "next/link";

// The file is 3× the shown size, so it stays sharp on high-density screens. The link carries the
// accessible name, so the picture itself is decorative.
export function Logo() {
  return (
    <Link href="/" aria-label="صفحه اصلی" className="flex shrink-0 items-center">
      <Image src="/logo.png" alt="" width={51} height={44} priority className="h-11 w-auto" />
    </Link>
  );
}
