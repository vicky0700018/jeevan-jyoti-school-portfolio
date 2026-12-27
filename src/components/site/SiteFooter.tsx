import { Link } from "@tanstack/react-router";

import { callLink, externalLink } from "@/lib/school/links";
import { useSite } from "@/lib/school/store";

import { Icon } from "./Icon";
import type { IconName } from "./Icon";
import { Logo } from "./Logo";
import { MORE_NAV } from "./SiteHeader";

const linkClass = "text-sm text-primary-foreground/75 hover:text-accent";
const headClass = "mb-4 font-display text-lg font-semibold text-primary-foreground";

export function SiteFooter() {
  const { data } = useSite();
  const { settings } = data;
  const phoneHref = callLink(settings.phone);
  const mapHref = externalLink(settings.mapUrl);
  const socials: { name: IconName; label: string; href: string | null }[] = [
    { name: "instagram", label: "Instagram", href: externalLink(settings.instagram) },
    { name: "facebook", label: "Facebook", href: externalLink(settings.facebook) },
    { name: "youtube", label: "YouTube", href: externalLink(settings.youtube) },
  ];
  const liveSocials = socials.filter((s) => s.href);

  return (
    <footer className="relative mt-24 bg-primary text-primary-foreground">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -top-8 block h-8 w-full text-primary sm:-top-12 sm:h-12"
      >
        <path fill="currentColor" d="M0 48h1440V20c-240 28-480 28-720 8S240-8 0 20z" />
      </svg>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-12 pt-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <Logo className="h-14 w-14 shrink-0 ring-2 ring-accent/60 rounded-full" />
            <span className="font-display text-xl font-semibold leading-tight">{settings.name}</span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-primary-foreground/75">
            {settings.footerAbout}
          </p>
          <div className="mt-5">
            {liveSocials.length > 0 ? (
              <ul className="flex gap-3">
                {liveSocials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href ?? "/"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${settings.name} on ${s.label}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground"
                    >
                      <Icon name={s.name} className="h-4.5 w-4.5" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-primary-foreground/60">
                Social media links will appear here once added by the school.
              </p>
            )}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h2 className={headClass}>Quick Links</h2>
          <ul className="space-y-2.5">
            <li>
              <Link to="/about" className={linkClass}>
                About Us
              </Link>
            </li>
            {MORE_NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Explore">
          <h2 className={headClass}>Explore</h2>
          <ul className="space-y-2.5">
            <li>
              <Link to="/academics" className={linkClass}>
                Academics
              </Link>
            </li>
            <li>
              <Link to="/admissions" className={linkClass}>
                Admissions
              </Link>
            </li>
            <li>
              <Link to="/gallery" className={linkClass}>
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/contact" className={linkClass}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={headClass}>Contact</h2>
          <ul className="space-y-3 text-sm text-primary-foreground/75">
            <li className="flex gap-3">
              <Icon name="mapPin" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                {settings.address}
                {mapHref ? (
                  <a href={mapHref} target="_blank" rel="noopener noreferrer" className="mt-1 block font-semibold text-accent hover:underline">
                    View on map
                  </a>
                ) : null}
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {phoneHref ? (
                <a href={phoneHref} className="hover:text-accent">
                  {settings.phone}
                </a>
              ) : (
                <span>Phone number to be added</span>
              )}
            </li>
            <li className="flex gap-3">
              <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {settings.email ? (
                <a href={`mailto:${settings.email}`} className="break-all hover:text-accent">
                  {settings.email}
                </a>
              ) : (
                <span>Email to be added</span>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-primary-foreground/65 md:flex-row md:items-center md:justify-between">
          <div>
            <p>© {settings.name}. All rights reserved.</p>
            {settings.footerNote ? <p className="mt-1">{settings.footerNote}</p> : null}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pr-16 md:pr-20">
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 font-semibold text-primary-foreground/85 hover:text-accent"
            >
              <Icon name="settings" className="h-3.5 w-3.5" />
              Admin Login
            </Link>
            <p className="text-primary-foreground/85">Designed and development by SOSynch Ai Tech</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
