import { Link, useRouter } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { isInternalPath } from "@/lib/school/links";

import { Icon } from "./Icon";

export const PLACEHOLDER = "/images/placeholder.svg";

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60";
export const btn = {
  primary: `${btnBase} bg-accent text-accent-foreground shadow-soft hover:brightness-105`,
  navy: `${btnBase} bg-primary text-primary-foreground shadow-soft hover:bg-primary-deep`,
  outline: `${btnBase} border-2 border-primary/20 bg-card text-primary hover:border-primary/50`,
  light: `${btnBase} border-2 border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground/10`,
  teal: `${btnBase} bg-secondary-deep text-secondary-foreground shadow-soft hover:brightness-110`,
};

/** Image that swaps to a local placeholder when its source is empty or fails to load. */
export function SmartImage({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const ref = useRef<HTMLImageElement>(null);
  const shown = !src || failedSrc === src ? PLACEHOLDER : src;

  // An image can fail before React attaches onError (server-rendered HTML), so check once on mount.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0 && src) setFailedSrc(src);
  }, [src]);

  return (
    <img
      ref={ref}
      src={shown}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...(eager ? { fetchPriority: "high" as const } : {})}
      onError={() => {
        if (src) setFailedSrc(src);
      }}
    />
  );
}

/** Link for admin-edited targets: in-app paths navigate without a reload, others open in a new tab. */
export function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const router = useRouter();
  if (isInternalPath(href)) {
    return (
      <a
        href={href}
        className={className}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
          event.preventDefault();
          void router.navigate({ href });
        }}
      >
        {children}
      </a>
    );
  }
  return (
    <a href={href || "/"} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.dataset["reveal"] = "pending";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset["reveal"] = "shown";
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} data-reveal="shown" className={className} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? (
        <p
          className={`mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${light ? "text-accent" : "text-accent-deep"}`}
        >
          <span className="h-px w-8 bg-current" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-3xl font-semibold leading-tight text-balance sm:text-4xl ${light ? "text-primary-foreground" : "text-primary"}`}
      >
        {title}
      </h2>
      {text ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-primary-foreground/80" : "text-muted-foreground"}`}
        >
          {text}
        </p>
      ) : null}
    </div>
  );
}

export function PageBanner({
  title,
  text,
  crumb,
}: {
  title: string;
  text: string;
  crumb: string;
}) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 left-10 h-80 w-80 rounded-full bg-secondary/25 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-primary-foreground/70">
          <Link to="/" className="hover:text-accent">
            Home
          </Link>
          <Icon name="chevronRight" className="h-3.5 w-3.5" />
          <span className="text-accent">{crumb}</span>
        </nav>
        <h1 className="fade-up max-w-3xl text-4xl font-semibold leading-tight text-balance sm:text-5xl">
          {title}
        </h1>
        <p className="fade-up mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
          {text}
        </p>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="relative block h-8 w-full text-background sm:h-12"
      >
        <path fill="currentColor" d="M0 48h1440V20c-240 28-480 28-720 8S240-8 0 20z" />
      </svg>
    </section>
  );
}

export function DemoBadge({ children = "Demo content" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-accent/25 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
      <Icon name="info" className="h-3 w-3" />
      {children}
    </span>
  );
}

export function Paragraphs({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`space-y-4 ${className}`}>
      {text
        .split(/\n+/)
        .filter((line) => line.trim())
        .map((line) => (
          <p key={line}>{line}</p>
        ))}
    </div>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-primary/25 bg-card px-6 py-14 text-center">
      <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted text-primary">
        <Icon name="inbox" />
      </span>
      <p className="font-display text-xl font-semibold text-primary">{title}</p>
      <p className="mt-2 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

export function ViewMore({ to, label }: { to: string; label: string }) {
  return (
    <SmartLink
      href={to}
      className="group inline-flex items-center gap-2 text-sm font-bold text-secondary-deep hover:text-primary"
    >
      {label}
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary/15 transition group-hover:translate-x-1 group-hover:bg-accent">
        <Icon name="arrowRight" className="h-3.5 w-3.5" />
      </span>
    </SmartLink>
  );
}

export function Avatar({
  name,
  photo,
  className = "h-24 w-24 text-2xl",
}: {
  name: string;
  photo: string;
  className?: string;
}) {
  const initials = name
    .replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, "")
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();
  if (photo) {
    return <SmartImage src={photo} alt={name} className={`${className} shrink-0 rounded-full object-cover`} />;
  }
  return (
    <span
      role="img"
      aria-label={`${name} (photo to be added)`}
      className={`${className} flex shrink-0 items-center justify-center rounded-full bg-linear-to-br from-secondary to-secondary-deep font-display font-semibold text-secondary-foreground`}
    >
      {initials || "?"}
    </span>
  );
}
