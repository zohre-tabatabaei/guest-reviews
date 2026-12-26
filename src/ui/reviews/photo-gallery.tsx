"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { toPersianDigits } from "@/lib/format";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/ui/common/icons";

interface Photo {
  url: string;
  alt: string;
}

export function PhotoGallery({ photos, author }: { photos: Photo[]; author: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (photoIndex: number) => {
    setIndex(photoIndex);
    dialogRef.current?.showModal();
  };
  const step = (delta: number) => setIndex((current) => (current + delta + photos.length) % photos.length);
  const photo = photos[index];

  return (
    <>
      <ul aria-label={`عکس‌های ${author}`} className="-mx-1 mt-5 flex gap-3 overflow-x-auto px-1 pb-1 scrollbar-thin">
        {photos.map((item, photoIndex) => (
          <li key={item.url + photoIndex} className="shrink-0">
            <button
              type="button"
              onClick={() => open(photoIndex)}
              aria-label={`نمایش بزرگ: ${item.alt}`}
              className="block overflow-hidden rounded-lg"
            >
              <Image
                src={item.url}
                alt={item.alt}
                width={112}
                height={96}
                className="h-24 w-28 object-cover transition-transform duration-300 hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`عکس‌های ${author}`}
        onClick={(event) => event.target === dialogRef.current && dialogRef.current.close()}
        onKeyDown={(event) => {
          // In a right-to-left gallery the left arrow moves forward.
          if (event.key === "ArrowLeft") step(1);
          if (event.key === "ArrowRight") step(-1);
        }}
        className="m-auto w-[min(880px,92vw)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80"
      >
        <figure className="relative">
          <Image
            src={photo.url}
            alt={photo.alt}
            width={880}
            height={660}
            className="max-h-[80dvh] w-full rounded-xl bg-black object-contain"
          />
          <figcaption className="mt-3 flex items-center justify-between text-sm text-white/85">
            <span>{photo.alt}</span>
            <span className="tabular-nums">
              {toPersianDigits(index + 1)} از {toPersianDigits(photos.length)}
            </span>
          </figcaption>
          <button
            type="button"
            autoFocus
            aria-label="بستن"
            onClick={() => dialogRef.current?.close()}
            className="absolute top-3 left-3 flex size-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
          >
            <CloseIcon />
          </button>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="عکس قبلی"
                onClick={() => step(-1)}
                className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
              >
                <ChevronRightIcon />
              </button>
              <button
                type="button"
                aria-label="عکس بعدی"
                onClick={() => step(1)}
                className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
              >
                <ChevronLeftIcon />
              </button>
            </>
          )}
        </figure>
      </dialog>
    </>
  );
}
