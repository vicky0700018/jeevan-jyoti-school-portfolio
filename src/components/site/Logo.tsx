import { useSite } from "@/lib/school/store";

/** Temporary book-and-sunrise emblem. Replaced by the uploaded logo when one is set in admin. */
export function Emblem({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="School emblem">
      <circle cx="32" cy="32" r="31" fill="var(--color-primary)" />
      <circle cx="32" cy="32" r="27.5" fill="none" stroke="var(--color-accent)" strokeWidth="1.2" />
      <g stroke="var(--color-accent)" strokeWidth="2.2" strokeLinecap="round">
        <path d="M32 9.500v5M17.5 15.500l3.2 3.800M46.5 15.500l-3.2 3.800M11 27l4.6 1.800M53 27l-4.6 1.8" />
      </g>
      <path d="M20 35a12 12 0 0 1 24 0z" fill="var(--color-accent)" />
      <path
        d="M11 37.500c7-3.5 14-3.5 21 0 7-3.5 14-3.5 21 0v12c-7-3.5-14-3.5-21 0-7-3.5-14-3.5-21 0z"
        fill="var(--color-background)"
      />
      <path d="M32 37.500v12" stroke="var(--color-secondary)" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M15.5 41c4.5-1.6 8.5-1.6 12.5 0M36 41c4-1.6 8-1.6 12.5 0"
        stroke="var(--color-secondary)"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function Logo({ className = "h-12 w-12" }: { className?: string }) {
  const { data } = useSite();
  if (data.settings.logo) {
    return (
      <img
        src={data.settings.logo}
        alt={`${data.settings.name} logo`}
        className={`${className} rounded-full bg-card object-contain`}
      />
    );
  }
  return <Emblem className={className} />;
}
