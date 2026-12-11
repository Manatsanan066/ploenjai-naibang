import React from 'react';
import { LoopPhoto, useGalleryTicker } from './LoopPhotoSlot.jsx';

export function HeroCollage({ images, title }) {
  const ticker = useGalleryTicker(images.length, 3600);

  return (
    <div
      className="relative"
      onMouseEnter={() => ticker.setPaused(true)}
      onMouseLeave={() => ticker.setPaused(false)}
    >
      {/* Soft aqua-sage blob behind bottom-left */}
      <div
        aria-hidden="true"
        className="absolute -bottom-5 -left-5 w-44 h-44 rounded-[60%_40%_55%_45%] bg-[#D6ECEB]/75 pointer-events-none z-0"
      />
      {/* Minimal palm line-art accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 80"
        className="hidden sm:block absolute bottom-16 -left-8 w-12 h-16 text-[#3A5F44]/60 pointer-events-none z-10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M32 76 C30 56, 31 40, 34 26" />
        <path d="M34 26 C22 18, 12 22, 6 30" />
        <path d="M34 26 C24 14, 16 10, 8 14" />
        <path d="M34 26 C34 12, 42 8, 52 12" />
        <path d="M34 26 C46 18, 56 24, 60 32" />
        <path d="M34 26 C42 28, 48 34, 52 40" />
      </svg>

      <div className="relative z-10 space-y-3.5 group/collage">
        <div className="grid grid-cols-12 gap-3.5 items-end">
          <div className="col-span-7 aspect-[4/3.6] overflow-hidden rounded-[26px_42px_26px_48px] shadow-md border border-white transition-all duration-300 cursor-pointer group-hover/collage:opacity-70 group-hover/collage:scale-[0.95] hover:!opacity-100 hover:!scale-[1.35] hover:z-50 hover:shadow-2xl relative">
            <LoopPhoto images={images} slotIndex={0} tick={ticker.tick} alt={`${title} ภาพที่ 1`} />
          </div>
          <div className="col-span-5 aspect-square overflow-hidden rounded-[36px_22px_40px_22px] shadow-md border border-white transition-all duration-300 cursor-pointer group-hover/collage:opacity-70 group-hover/collage:scale-[0.95] hover:!opacity-100 hover:!scale-[1.4] hover:z-50 hover:shadow-2xl relative">
            <LoopPhoto images={images} slotIndex={1} tick={ticker.tick} alt={`${title} ภาพที่ 2`} />
          </div>
        </div>

        <div className="w-full aspect-[16/7.5] overflow-hidden rounded-[24px_48px_30px_42px] shadow-md border border-white transition-all duration-300 cursor-pointer group-hover/collage:opacity-70 group-hover/collage:scale-[0.95] hover:!opacity-100 hover:!scale-[1.3] hover:z-50 hover:shadow-2xl relative">
          <LoopPhoto images={images} slotIndex={2} tick={ticker.tick} alt={`${title} ภาพที่ 3`} />
        </div>
      </div>

    </div>
  );
}

export function OffsetLeftCollage({ images, title }) {
  const ticker = useGalleryTicker(images.length, 3800);

  return (
    <div
      className="relative py-4"
      onMouseEnter={() => ticker.setPaused(true)}
      onMouseLeave={() => ticker.setPaused(false)}
    >
      {/* Top-Left Green Brush Splash Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 80 120"
        className="hidden sm:block absolute -top-2 -left-4 w-14 h-24 text-[#3A5F44]/75 pointer-events-none z-0"
        fill="currentColor"
      >
        <path d="M22 10 C32 22, 18 45, 28 65 C36 80, 20 98, 12 110 C6 92, 10 70, 4 50 C0 32, 10 18, 22 10 Z" />
        <path d="M40 24 C48 36, 38 56, 44 74 C36 66, 30 48, 40 24 Z" opacity="0.7" />
      </svg>

      {/* Top-Right Dotted Trail + Boat Icon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 110 60"
        className="hidden sm:block absolute top-3 right-2 w-24 h-14 text-[#3A5F44] pointer-events-none z-20"
        fill="none"
      >
        <path d="M5 48 Q 35 55, 55 32 T 92 18" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.55" />
        <g transform="translate(86, 6) rotate(-12)" fill="currentColor" opacity="0.85">
          <path d="M2 12 L22 12 L18 17 L6 17 Z" />
          <path d="M12 2 L12 12 L19 10 Z" />
        </g>
      </svg>

      {/* Bottom-Center/Right Green Brush Splash Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 70"
        className="hidden sm:block absolute -bottom-2 left-[38%] w-24 h-14 text-[#6E8E77]/75 pointer-events-none z-20"
        fill="currentColor"
      >
        <path d="M10 45 C30 22, 60 15, 95 25 C82 40, 50 56, 15 58 Z" />
        <path d="M35 18 C55 8, 82 10, 108 16 C92 26, 62 30, 35 18 Z" opacity="0.65" />
      </svg>

      <div className="relative z-10 grid grid-cols-12 gap-3 items-start group/collage">
        <div className="col-span-9 aspect-[16/9] rounded-xl overflow-hidden shadow-lg border-4 border-white bg-white transition-all duration-300 cursor-pointer group-hover/collage:opacity-70 group-hover/collage:scale-[0.95] hover:!opacity-100 hover:!scale-[1.3] hover:z-50 hover:shadow-2xl relative">
          <LoopPhoto images={images} slotIndex={0} tick={ticker.tick} alt={`${title} ภาพที่ 1`} />
        </div>
        <div className="col-span-3" />

        <div className="col-span-7 aspect-[16/10] rounded-xl overflow-hidden shadow-lg border-4 border-white bg-white -mt-1 transition-all duration-300 cursor-pointer group-hover/collage:opacity-70 group-hover/collage:scale-[0.95] hover:!opacity-100 hover:!scale-[1.35] hover:z-50 hover:shadow-2xl relative">
          <LoopPhoto images={images} slotIndex={1} tick={ticker.tick} alt={`${title} ภาพที่ 2`} />
        </div>

        <div className="col-span-5 aspect-[4/4.6] rounded-xl overflow-hidden shadow-xl border-4 border-white bg-white -mt-16 sm:-mt-24 transition-all duration-300 cursor-pointer group-hover/collage:opacity-70 group-hover/collage:scale-[0.95] hover:!opacity-100 hover:!scale-[1.4] hover:z-50 hover:shadow-2xl relative">
          <LoopPhoto images={images} slotIndex={2} tick={ticker.tick} alt={`${title} ภาพที่ 3`} />
        </div>
      </div>

    </div>
  );
}

export function TiltedRightCollage({ images, title }) {
  const ticker = useGalleryTicker(images.length, 4000);

  return (
    <div
      className="flex flex-col items-center justify-center py-4"
      onMouseEnter={() => ticker.setPaused(true)}
      onMouseLeave={() => ticker.setPaused(false)}
    >
      <div className="relative flex items-center justify-center w-full max-w-2xl group/collage">
        <div className="w-[38%] sm:w-[36%] aspect-[4/4.6] rounded-2xl overflow-hidden border-[5px] border-white shadow-[0_18px_38px_rgba(31,59,44,0.22)] -rotate-6 -mr-6 sm:-mr-8 mt-4 z-10 transition-all duration-300 bg-white cursor-pointer group-hover/collage:opacity-70 group-hover/collage:scale-[0.95] hover:!opacity-100 hover:z-50 hover:!scale-[1.4] hover:-rotate-1 hover:shadow-2xl">
          <LoopPhoto images={images} slotIndex={0} tick={ticker.tick} alt={`${title} ภาพที่ 1`} />
        </div>

        <div className="w-[40%] sm:w-[38%] aspect-[3.6/4.8] rounded-2xl overflow-hidden border-[5px] border-white shadow-[0_22px_44px_rgba(31,59,44,0.28)] rotate-3 z-20 transition-all duration-300 bg-white cursor-pointer group-hover/collage:opacity-70 group-hover/collage:scale-[0.95] hover:!opacity-100 hover:z-50 hover:!scale-[1.4] hover:rotate-0 hover:shadow-2xl">
          <LoopPhoto images={images} slotIndex={1} tick={ticker.tick} alt={`${title} ภาพที่ 2`} />
        </div>

        <div className="w-[38%] sm:w-[36%] aspect-[4/4.3] rounded-2xl overflow-hidden border-[5px] border-white shadow-[0_18px_38px_rgba(31,59,44,0.22)] rotate-[8deg] -ml-6 sm:-ml-8 mt-2 z-20 transition-all duration-300 bg-white cursor-pointer group-hover/collage:opacity-70 group-hover/collage:scale-[0.95] hover:!opacity-100 hover:z-50 hover:!scale-[1.4] hover:rotate-1 hover:shadow-2xl">
          <LoopPhoto images={images} slotIndex={2} tick={ticker.tick} alt={`${title} ภาพที่ 3`} />
        </div>
      </div>

    </div>
  );
}
