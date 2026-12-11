import React, { useEffect, useState } from 'react';

/**
 * Renders an image slot that automatically loops through a gallery array
 * with a staggered crossfade transition when more than 3 images exist.
 */
export function useGalleryTicker(totalImages, intervalMs = 3500) {
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setTick(0);
  }, [totalImages]);

  useEffect(() => {
    if (totalImages <= 1 || paused) return undefined;
    const timer = setInterval(() => {
      setTick((prev) => (prev + 1) % totalImages);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [totalImages, intervalMs, paused]);

  return {
    tick,
    paused,
    setPaused,
    next: () => setTick((prev) => (prev + 1) % Math.max(totalImages, 1)),
    prev: () => setTick((prev) => (prev - 1 + Math.max(totalImages, 1)) % Math.max(totalImages, 1)),
  };
}

export function LoopPhoto({ images, slotIndex, tick, alt, className = '' }) {
  const safeImages = images && images.length > 0 ? images : [];
  const len = safeImages.length;
  const currentIdx = len > 0 ? (tick + slotIndex) % len : 0;
  const currentSrc = safeImages[currentIdx] || '';

  const [layers, setLayers] = useState({
    base: currentSrc,
    top: currentSrc,
    showTop: false,
  });

  // Preload next image so crossfade never stutters
  useEffect(() => {
    if (len <= 1) return;
    const nextIdx = (currentIdx + 1) % len;
    const img = new Image();
    img.src = safeImages[nextIdx];
  }, [currentIdx, len, safeImages]);

  useEffect(() => {
    if (!currentSrc) return;
    if (currentSrc === layers.top && layers.showTop) return;
    if (currentSrc === layers.base && !layers.showTop) return;

    const visibleSrc = layers.showTop ? layers.top : layers.base;
    setLayers({ base: visibleSrc, top: currentSrc, showTop: false });

    let raf2;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setLayers((prev) => ({ ...prev, showTop: true }));
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [currentSrc]);

  if (len === 0) return null;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#EAECE8]">
      <img
        src={layers.base}
        alt={alt}
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${className}`}
      />
      {layers.top !== layers.base && (
        <img
          src={layers.top}
          alt={alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            layers.showTop ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
}
