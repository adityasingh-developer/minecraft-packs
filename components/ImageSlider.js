"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function ImageSlider({ images }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images.length) {
    return <p className="text-sm text-zinc-500">not-given</p>;
  }

  const activeImage = images[activeIndex];

  function previousImage() {
    setActiveIndex((index) => (index === 0 ? images.length - 1 : index - 1));
  }

  function nextImage() {
    setActiveIndex((index) => (index === images.length - 1 ? 0 : index + 1));
  }

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-3xl bg-[#161616]">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          priority
          sizes="(min-width: 1024px) 62rem, 100vw"
          className="object-cover"
        />
      </div>
      {images.length > 1 ? (
        <div className="mt-3 flex items-center justify-between">
          <button
            type="button"
            onClick={previousImage}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#161616] text-white"
            aria-label="Previous image"
          >
            <ChevronLeft size={18} strokeWidth={2.25} aria-hidden="true" />
          </button>
          <span className="text-sm font-medium text-zinc-500">
            {activeIndex + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={nextImage}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#161616] text-white"
            aria-label="Next image"
          >
            <ChevronRight size={18} strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
