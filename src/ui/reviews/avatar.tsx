import Image from "next/image";
import { UserIcon } from "@/ui/common/icons";

const TONES = ["#f6d5c4", "#cfe3f6", "#d6ecd2", "#efd9f2", "#f8e7b9", "#d3e9ea"];

function toneFor(name: string) {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return TONES[hash % TONES.length];
}

export function Avatar({ name, src }: { name: string; src: string | null }) {
  if (src) {
    return <Image src={src} alt="" width={44} height={44} className="size-11 shrink-0 rounded-full object-cover" />;
  }
  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: toneFor(name) }}
      className="flex size-11 shrink-0 items-center justify-center rounded-full text-[#3a3a3a]"
    >
      <UserIcon size={22} />
    </span>
  );
}
