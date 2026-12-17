"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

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
const CLICK_THRESHOLD = 8;
const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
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

  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(MIN_ZOOM);
  const [lightboxPan, setLightboxPan] = useState({ x: 0, y: 0 });
  const [isLightboxPanning, setIsLightboxPanning] = useState(false);

  const dragState = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
  } | null>(null);

  const lightboxPanRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
  } | null>(null);

  const lightboxImageRef = useRef<HTMLDivElement>(null);

  const goTo = (next: number) => {
    setIndex((next + SLIDES.length) % SLIDES.length);
  };

  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  const resetLightboxView = () => {
    setLightboxZoom(MIN_ZOOM);
    setLightboxPan({ x: 0, y: 0 });
  };

  const openLightbox = () => {
    resetLightboxView();
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    setIsLightboxPanning(false);
    lightboxPanRef.current = null;
  };

  const clampLightboxPan = (x: number, y: number, level: number) => {
    const rect = lightboxImageRef.current?.getBoundingClientRect();
    const maxX = rect ? (rect.width * (level - 1)) / 2 : 0;
    const maxY = rect ? (rect.height * (level - 1)) / 2 : 0;
    return { x: clamp(x, -maxX, maxX), y: clamp(y, -maxY, maxY) };
  };

  const changeLightboxZoom = (level: number) => {
    const clamped = clamp(Math.round(level * 10) / 10, MIN_ZOOM, MAX_ZOOM);
    setLightboxZoom(clamped);
    setLightboxPan((current) => clampLightboxPan(current.x, current.y, clamped));
  };

  const lightboxGoTo = (direction: number) => {
    setIndex((current) => (current + direction + SLIDES.length) % SLIDES.length);
    resetLightboxView();
  };

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      isHovered ||
      isFocused ||
      isDragging ||
      isLightboxOpen
    )
      return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, prefersReducedMotion, isHovered, isFocused, isDragging, isLightboxOpen]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const step = (direction: number) => {
      setIndex((current) => (current + direction + SLIDES.length) % SLIDES.length);
      setLightboxZoom(MIN_ZOOM);
      setLightboxPan({ x: 0, y: 0 });
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        setLightboxZoom((current) => clamp(current + ZOOM_STEP, MIN_ZOOM, MAX_ZOOM));
      } else if (event.key === "-") {
        event.preventDefault();
        setLightboxZoom((current) => clamp(current - ZOOM_STEP, MIN_ZOOM, MAX_ZOOM));
      } else if (event.key === "0") {
        resetLightboxView();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isLightboxOpen]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragState.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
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
    if (Math.abs(dx) <= CLICK_THRESHOLD) openLightbox();
    else if (dx <= -SWIPE_THRESHOLD) next();
    else if (dx >= SWIPE_THRESHOLD) prev();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox();
    }
  };

  const handleLightboxPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (lightboxZoom <= MIN_ZOOM) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    lightboxPanRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startPanX: lightboxPan.x,
      startPanY: lightboxPan.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsLightboxPanning(true);
  };

  const handleLightboxPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const pan = lightboxPanRef.current;
    if (!pan || pan.pointerId !== event.pointerId) return;
    const dx = event.clientX - pan.startX;
    const dy = event.clientY - pan.startY;
    setLightboxPan(clampLightboxPan(pan.startPanX + dx, pan.startPanY + dy, lightboxZoom));
  };

  const endLightboxPan = (event: React.PointerEvent<HTMLDivElement>) => {
    const pan = lightboxPanRef.current;
    if (!pan || pan.pointerId !== event.pointerId) return;
    lightboxPanRef.current = null;
    setIsLightboxPanning(false);
  };

  const handleLightboxWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    const direction = event.deltaY < 0 ? 1 : -1;
    changeLightboxZoom(lightboxZoom + direction * ZOOM_STEP);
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
        className="sg-viewport"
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

        <span className="sg-counter" aria-hidden="true">
          {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
        </span>
      </div>

      <p className="sg-hint">Click a slide to open the full-size viewer</p>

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

      {isLightboxOpen &&
        createPortal(
          <div
            className="sg-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="StateGap slide viewer"
            onClick={closeLightbox}
          >
            <div className="sg-lightbox-topbar" onClick={(event) => event.stopPropagation()}>
              <span className="sg-lightbox-counter">
                {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="sg-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close viewer"
              >
                <X size={22} />
              </button>
            </div>

            <button
              type="button"
              className="sg-lightbox-nav sg-lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                lightboxGoTo(-1);
              }}
              aria-label="Previous slide"
            >
              <ChevronLeft size={26} />
            </button>

            <div
              className="sg-lightbox-stage"
              onClick={(event) => event.stopPropagation()}
            >
              <div
                ref={lightboxImageRef}
                className={`sg-lightbox-image ${lightboxZoom > MIN_ZOOM ? "is-zoomable" : ""}`}
                onPointerDown={handleLightboxPointerDown}
                onPointerMove={handleLightboxPointerMove}
                onPointerUp={endLightboxPan}
                onPointerCancel={endLightboxPan}
                onWheel={handleLightboxWheel}
              >
                <Image
                  src={SLIDES[index].src}
                  alt={SLIDES[index].alt}
                  fill
                  sizes="90vw"
                  draggable={false}
                  priority
                  style={{
                    transform: `translate3d(${lightboxPan.x}px, ${lightboxPan.y}px, 0) scale(${lightboxZoom})`,
                    transition: isLightboxPanning ? "none" : "transform 0.22s ease",
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              className="sg-lightbox-nav sg-lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                lightboxGoTo(1);
              }}
              aria-label="Next slide"
            >
              <ChevronRight size={26} />
            </button>

            <div
              className="sg-lightbox-controls"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="sg-lightbox-button"
                onClick={() => changeLightboxZoom(lightboxZoom - ZOOM_STEP)}
                disabled={lightboxZoom <= MIN_ZOOM}
                aria-label="Zoom out"
                title="Zoom out"
              >
                <ZoomOut size={18} />
              </button>
              <span className="sg-lightbox-level" aria-live="polite">
                {Math.round(lightboxZoom * 100)}%
              </span>
              <button
                type="button"
                className="sg-lightbox-button"
                onClick={() => changeLightboxZoom(lightboxZoom + ZOOM_STEP)}
                disabled={lightboxZoom >= MAX_ZOOM}
                aria-label="Zoom in"
                title="Zoom in"
              >
                <ZoomIn size={18} />
              </button>
              <button
                type="button"
                className="sg-lightbox-button"
                onClick={resetLightboxView}
                disabled={lightboxZoom <= MIN_ZOOM}
                aria-label="Reset zoom"
                title="Reset zoom"
              >
                <RotateCcw size={18} />
              </button>
            </div>
          </div>,
          document.body
        )}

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
          cursor: zoom-in;
          touch-action: pan-y;
          user-select: none;
        }
        .sg-viewport:active {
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
        .sg-hint {
          margin: 0;
          font-size: 0.72rem;
          color: var(--color-text-muted);
          text-align: center;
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
        .sg-lightbox {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(5, 7, 12, 0.94);
          backdrop-filter: blur(10px);
          touch-action: none;
        }
        .sg-lightbox-topbar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.25rem;
          z-index: 2;
        }
        .sg-lightbox-counter {
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: rgba(255, 255, 255, 0.8);
          font-variant-numeric: tabular-nums;
        }
        .sg-lightbox-close {
          display: grid;
          place-items: center;
          width: 40px;
          height: 40px;
          padding: 0;
          border: none;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .sg-lightbox-close:hover {
          background: rgba(255, 255, 255, 0.18);
        }
        .sg-lightbox-stage {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4.5rem 4.5rem 6rem;
          box-sizing: border-box;
        }
        .sg-lightbox-image {
          position: relative;
          width: min(72vw, 62vh);
          aspect-ratio: 4 / 5;
          overflow: hidden;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.04);
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.55);
          touch-action: none;
        }
        .sg-lightbox-image.is-zoomable {
          cursor: grab;
        }
        .sg-lightbox-image.is-zoomable:active {
          cursor: grabbing;
        }
        .sg-lightbox-image :global(img) {
          object-fit: contain;
          pointer-events: none;
          user-select: none;
        }
        .sg-lightbox-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          padding: 0;
          border: none;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          cursor: pointer;
          transition: background 0.2s ease;
          z-index: 2;
        }
        .sg-lightbox-nav:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        .sg-lightbox-prev { left: 1rem; }
        .sg-lightbox-next { right: 1rem; }
        .sg-lightbox-controls {
          position: absolute;
          bottom: 1.25rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.3rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(10px);
          z-index: 2;
        }
        .sg-lightbox-button {
          display: grid;
          place-items: center;
          width: 34px;
          height: 34px;
          padding: 0;
          border: none;
          border-radius: 9999px;
          background: transparent;
          color: #fff;
          cursor: pointer;
          transition: background 0.2s ease, opacity 0.2s ease;
        }
        .sg-lightbox-button:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.16);
        }
        .sg-lightbox-button:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }
        .sg-lightbox-level {
          min-width: 44px;
          text-align: center;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          color: #fff;
          font-variant-numeric: tabular-nums;
        }
        @media (max-width: 640px) {
          .sg-nav { opacity: 1; }
          .sg-lightbox-stage { padding: 3.5rem 3.5rem 5rem; }
          .sg-lightbox-image { width: min(82vw, 58vh); }
          .sg-lightbox-nav { width: 38px; height: 38px; }
          .sg-lightbox-prev { left: 0.5rem; }
          .sg-lightbox-next { right: 0.5rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sg-track { transition: none !important; }
        }
      `}</style>
    </div>
  );
}
