"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";

const SLIDES = [
  {
    src: "/projects/stategap/slide-01.webp",
    alt: "StateGap slide 1: Docker Compose says up-to-date while your container still serves old config bytes",
  },
  {
    src: "/projects/stategap/slide-02.webp",
    alt: "StateGap slide 2: Live drift detection before it hits production",
  },
  {
    src: "/projects/stategap/slide-03.webp",
    alt: "StateGap slide 3: How it works with byte-exact SHA-256 and no docker exec",
  },
  {
    src: "/projects/stategap/slide-04.webp",
    alt: "StateGap slide 4: Built for scripts and CI pipelines with JSON output and exit codes",
  },
  {
    src: "/projects/stategap/slide-05.webp",
    alt: "StateGap slide 5: First Rust project verified with live Docker tests",
  },
];

const AUTOPLAY_MS = 5000;
const SWIPE_THRESHOLD = 50;
const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export default function StateGapCarousel() {
  const [index, setIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const viewportRef = useRef<HTMLDivElement>(null);

  const dragState = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    mode: "swipe" | "pan";
    startPanX: number;
    startPanY: number;
  } | null>(null);

  const goTo = (next: number) => {
    setIndex((next + SLIDES.length) % SLIDES.length);
    setZoom(MIN_ZOOM);
    setPan({ x: 0, y: 0 });
  };

  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  const clampPan = (x: number, y: number, level: number) => {
    const rect = viewportRef.current?.getBoundingClientRect();
    const maxX = rect ? (rect.width * (level - 1)) / 2 : 0;
    const maxY = rect ? (rect.height * (level - 1)) / 2 : 0;
    return { x: clamp(x, -maxX, maxX), y: clamp(y, -maxY, maxY) };
  };

  const changeZoom = (level: number) => {
    const clamped = clamp(Math.round(level * 10) / 10, MIN_ZOOM, MAX_ZOOM);
    setZoom(clamped);
    setPan((current) => clampPan(current.x, current.y, clamped));
  };

  const resetZoom = () => {
    setZoom(MIN_ZOOM);
    setPan({ x: 0, y: 0 });
  };

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isHovered || isFocused || isDragging || zoom > MIN_ZOOM) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
      setZoom(MIN_ZOOM);
      setPan({ x: 0, y: 0 });
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, prefersReducedMotion, isHovered, isFocused, isDragging, zoom]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragState.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      mode: zoom > MIN_ZOOM ? "pan" : "swipe",
      startPanX: pan.x,
      startPanY: pan.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;

    if (drag.mode === "pan") {
      setPan(clampPan(drag.startPanX + dx, drag.startPanY + dy, zoom));
      return;
    }

    if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 12) {
      dragState.current = null;
      setDragOffset(0);
      setIsDragging(false);
      return;
    }
    setDragOffset(dx);
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    dragState.current = null;
    setDragOffset(0);
    setIsDragging(false);
    if (drag.mode === "pan") return;
    if (dx <= -SWIPE_THRESHOLD) next();
    else if (dx >= SWIPE_THRESHOLD) prev();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    } else if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      changeZoom(zoom + ZOOM_STEP);
    } else if (event.key === "-") {
      event.preventDefault();
      changeZoom(zoom - ZOOM_STEP);
    } else if (event.key === "0") {
      event.preventDefault();
      resetZoom();
    }
  };

  return (
    <div
      className="sg-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="StateGap slide carousel"
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={viewportRef}
        className={`sg-viewport ${zoom > MIN_ZOOM ? "is-zoomed" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          className="sg-track"
          style={{
            transform: `translate3d(calc(${-index * 100}% + ${dragOffset}px), 0, 0)`,
            transition: isDragging ? "none" : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {SLIDES.map((slide, i) => (
            <div
              className="sg-slide"
              key={slide.src}
              aria-hidden={i !== index}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${SLIDES.length}`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 640px) 90vw, 440px"
                draggable={false}
                priority={i === 0}
                style={{
                  transform:
                    i === index
                      ? `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`
                      : undefined,
                  transition: isDragging ? "none" : "transform 0.25s ease",
                }}
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          className="sg-nav sg-nav-prev"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={prev}
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          className="sg-nav sg-nav-next"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={next}
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>

        <div className="sg-zoom-controls" role="group" aria-label="Zoom slide">
          <button
            type="button"
            className="sg-zoom-button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => changeZoom(zoom - ZOOM_STEP)}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Zoom out"
            title="Zoom out"
          >
            <ZoomOut size={16} />
          </button>
          <span className="sg-zoom-level" aria-live="polite">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            className="sg-zoom-button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => changeZoom(zoom + ZOOM_STEP)}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Zoom in"
            title="Zoom in"
          >
            <ZoomIn size={16} />
          </button>
          <button
            type="button"
            className="sg-zoom-button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={resetZoom}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Reset zoom"
            title="Reset zoom"
          >
            <RotateCcw size={16} />
          </button>
        </div>

        <span className="sg-counter" aria-hidden="true">
          {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
        </span>
      </div>

      <div className="sg-dots" role="tablist" aria-label="Choose slide">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to slide ${i + 1}`}
            className={`sg-dot ${i === index ? "is-active" : ""}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

      <style jsx>{`
        .sg-carousel {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.9rem;
          outline: none;
        }
        .sg-carousel:focus-visible .sg-viewport {
          box-shadow: 0 0 0 2px var(--portfolio-purple);
        }
        .sg-viewport {
          position: relative;
          width: 100%;
          max-width: 440px;
          aspect-ratio: 4 / 5;
          overflow: hidden;
          border-radius: 14px;
          border: 1px solid var(--color-border);
          background: var(--color-surface);
          cursor: grab;
          touch-action: pan-y;
          user-select: none;
        }
        .sg-viewport:active {
          cursor: grabbing;
        }
        .sg-viewport.is-zoomed {
          cursor: move;
          touch-action: none;
        }
        .sg-viewport.is-zoomed:active {
          cursor: grabbing;
        }
        .sg-track {
          display: flex;
          height: 100%;
          will-change: transform;
        }
        .sg-slide {
          position: relative;
          flex: 0 0 100%;
          width: 100%;
          height: 100%;
        }
        .sg-slide :global(img) {
          object-fit: cover;
          pointer-events: none;
        }
        .sg-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          display: grid;
          place-items: center;
          width: 36px;
          height: 36px;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(9, 12, 20, 0.55);
          color: #fff;
          cursor: pointer;
          opacity: 0;
          transition: opacity 0.2s ease, background 0.2s ease;
          backdrop-filter: blur(6px);
        }
        .sg-carousel:hover .sg-nav,
        .sg-carousel:focus-within .sg-nav {
          opacity: 1;
        }
        .sg-nav:hover {
          background: rgba(9, 12, 20, 0.8);
        }
        .sg-nav-prev { left: 0.6rem; }
        .sg-nav-next { right: 0.6rem; }
        .sg-zoom-controls {
          position: absolute;
          left: 0.75rem;
          bottom: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.2rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(9, 12, 20, 0.55);
          backdrop-filter: blur(6px);
        }
        .sg-zoom-button {
          display: grid;
          place-items: center;
          width: 26px;
          height: 26px;
          padding: 0;
          border: none;
          border-radius: 9999px;
          background: transparent;
          color: #fff;
          cursor: pointer;
          transition: background 0.2s ease, opacity 0.2s ease;
        }
        .sg-zoom-button:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.16);
        }
        .sg-zoom-button:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }
        .sg-zoom-level {
          min-width: 36px;
          text-align: center;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          color: #fff;
          font-variant-numeric: tabular-nums;
        }
        .sg-counter {
          position: absolute;
          right: 0.75rem;
          bottom: 0.75rem;
          padding: 0.2rem 0.5rem;
          border-radius: 9999px;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          color: #fff;
          background: rgba(9, 12, 20, 0.55);
          backdrop-filter: blur(6px);
          pointer-events: none;
        }
        .sg-dots {
          display: flex;
          gap: 0.5rem;
        }
        .sg-dot {
          width: 8px;
          height: 8px;
          padding: 0;
          border: none;
          border-radius: 9999px;
          background: var(--color-border);
          cursor: pointer;
          transition: width 0.25s ease, background 0.25s ease;
        }
        .sg-dot.is-active {
          width: 24px;
          background: var(--portfolio-purple);
        }
        @media (max-width: 640px) {
          .sg-nav { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sg-track { transition: none !important; }
        }
      `}</style>
    </div>
  );
}
