"use client";

import { useEffect, useRef, useState } from "react";

export default function Carousel({
  slides,
  onChange,
  className = "",
  peek = false,
  showArrows = true,
  showDots = true,
  autoPlay = false,
  interval = 4000,
  loop = false,
}: {
  slides: React.ReactNode[];
  onChange?: (index: number) => void;
  className?: string;
  peek?: boolean;
  showArrows?: boolean;
  showDots?: boolean;
  autoPlay?: boolean;
  interval?: number;
  loop?: boolean;
}) {
  const loopEnabled = loop && slides.length > 1;
  const extendedSlides = loopEnabled ? [...slides, slides[0]] : slides;

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0); // always a REAL index (0..slides.length-1)
  const [dragging, setDragging] = useState(false);
  const [hovering, setHovering] = useState(false);

  const startX = useRef(0);
  const startOffset = useRef(0);
  const currentOffset = useRef(0);
  const moved = useRef(false);
  const rawIndexRef = useRef(0); // raw index into extendedSlides (can equal slides.length for the clone)

  const reportIndex = (raw: number) => {
    rawIndexRef.current = raw;
    const real = raw % slides.length;
    setActive(real);
  };

  useEffect(() => {
  onChange?.(active);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const positions = () => {
    const track = trackRef.current;
    if (!track) return [];
    return Array.from(track.children).map((child) => (child as HTMLElement).offsetLeft);
  };

  const goTo = (rawIndex: number, instant = false) => {
    const track = trackRef.current;
    const pos = positions();
    if (!track || pos.length === 0) return;
    const clamped = Math.max(0, Math.min(pos.length - 1, rawIndex));
    currentOffset.current = -pos[clamped];
    track.style.transition = instant
      ? "none"
      : "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
    track.style.transform = `translateX(${currentOffset.current}px)`;
    reportIndex(clamped);
  };

  // After sliding onto the cloned first slide, silently snap back (no onChange call — already reporting real index 0)
  const onTransitionEnd = () => {
    if (loopEnabled && rawIndexRef.current === slides.length) {
      const track = trackRef.current;
      const pos = positions();
      if (!track || pos.length === 0) return;
      track.style.transition = "none";
      currentOffset.current = -pos[0];
      track.style.transform = `translateX(${currentOffset.current}px)`;
      rawIndexRef.current = 0;
    }
  };

  useEffect(() => {
    if (!autoPlay || slides.length <= 1) return;
    if (dragging || hovering) return;

    const id = setInterval(() => {
      const next = loopEnabled
        ? rawIndexRef.current + 1
        : (rawIndexRef.current + 1) % slides.length;
      goTo(next);
    }, interval);

    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, interval, dragging, hovering, slides.length, loopEnabled]);

  const onMouseDown = (e: React.MouseEvent) => {
    setDragging(true);
    moved.current = false;
    startX.current = e.pageX;
    startOffset.current = currentOffset.current;
    if (trackRef.current) trackRef.current.style.transition = "none";
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging) return;
    const dx = e.pageX - startX.current;
    if (Math.abs(dx) > 4) moved.current = true;
    currentOffset.current = startOffset.current + dx;
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(${currentOffset.current}px)`;
    }
  };

  const endDrag = () => {
    if (!dragging) return;
    setDragging(false);
    const pos = positions();
    let closest = 0;
    let minDist = Infinity;
    pos.forEach((p, i) => {
      const dist = Math.abs(-p - currentOffset.current);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    });
    goTo(closest);
  };

  const onClickCapture = (e: React.MouseEvent) => {
    if (moved.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div
      className={className}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="relative">
        <div
          ref={viewportRef}
          className={`overflow-hidden ${peek ? "px-10 md:px-16" : ""}`}
        >
          <div
            ref={trackRef}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={endDrag}
            onMouseLeave={endDrag}
            onClickCapture={onClickCapture}
            onTransitionEnd={onTransitionEnd}
            className="flex cursor-grab gap-4 select-none"
            style={{ transform: "translateX(0px)" }}
          >
            {extendedSlides.map((slide, i) => (
              <div
                key={i}
                onDragStart={(e) => e.preventDefault()}
                className={`flex-none transition-opacity duration-300 ${
                  peek ? "w-[78%] md:w-[62%]" : "w-full"
                } ${peek && i !== rawIndexRef.current ? "opacity-50" : "opacity-100"}`}
              >
                {slide}
              </div>
            ))}
          </div>
        </div>

        {showArrows && slides.length > 1 && (
          <>
            <button
              aria-label="ก่อนหน้า"
              onClick={() => goTo(Math.max(0, rawIndexRef.current - 1))}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-2.5 py-1.5 text-sm text-white backdrop-blur transition hover:bg-black/70"
            >
              ‹
            </button>
            <button
              aria-label="ถัดไป"
              onClick={() =>
                goTo(loopEnabled ? rawIndexRef.current + 1 : Math.min(slides.length - 1, rawIndexRef.current + 1))
              }
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-2.5 py-1.5 text-sm text-white backdrop-blur transition hover:bg-black/70"
            >
              ›
            </button>
          </>
        )}
      </div>

      {showDots && slides.length > 1 && (
        <div className="mt-3 flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`ไปที่รายการที่ ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all ${
                i === active ? "w-5 bg-[var(--primary)]" : "w-2 bg-[var(--line)]"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}