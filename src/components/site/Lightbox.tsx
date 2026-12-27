import { useEffect, useRef } from "react";

import type { GalleryImage } from "@/lib/school/types";

import { Icon } from "./Icon";
import { SmartImage } from "./ui";

export function Lightbox({
  images,
  index,
  onChange,
  onClose,
}: {
  images: GalleryImage[];
  index: number;
  onChange: (next: number) => void;
  onClose: () => void;
}) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const count = images.length;
  const current = images[index];
  const handlers = useRef({ onChange, onClose, index, count });
  useEffect(() => {
    handlers.current = { onChange, onClose, index, count };
  });

  useEffect(() => {
    const previous = document.activeElement;
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      const h = handlers.current;
      if (event.key === "Escape") h.onClose();
      if (event.key === "ArrowRight") h.onChange((h.index + 1) % h.count);
      if (event.key === "ArrowLeft") h.onChange((h.index - 1 + h.count) % h.count);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, []);

  if (!current) return null;
  const arrow =
    "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-card/95 text-primary shadow-lift hover:bg-accent";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[110] flex flex-col bg-primary-deep/95 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 text-primary-foreground">
        <p className="text-sm font-semibold" aria-live="polite">
          Image {index + 1} of {count}
        </p>
        <button
          ref={closeButton}
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-card/15 hover:bg-accent hover:text-accent-foreground"
        >
          <Icon name="x" />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        {count > 1 ? (
          <button
            type="button"
            onClick={() => onChange((index - 1 + count) % count)}
            aria-label="Previous image"
            className={`${arrow} left-3 sm:left-6`}
          >
            <Icon name="chevronLeft" />
          </button>
        ) : null}
        <SmartImage
          key={current.id}
          src={current.image}
          alt={current.alt}
          eager
          className="pop-in max-h-full max-w-full rounded-2xl object-contain shadow-lift"
        />
        {count > 1 ? (
          <button
            type="button"
            onClick={() => onChange((index + 1) % count)}
            aria-label="Next image"
            className={`${arrow} right-3 sm:right-6`}
          >
            <Icon name="chevronRight" />
          </button>
        ) : null}
      </div>
      <div className="px-5 py-5 text-center text-primary-foreground">
        <p className="font-display text-lg font-semibold">{current.caption}</p>
        <p className="mt-1 text-xs font-bold uppercase tracking-widest text-accent">{current.category}</p>
      </div>
    </div>
  );
}
