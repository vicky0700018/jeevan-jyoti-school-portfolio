import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { callLink } from "@/lib/school/links";
import { useSite } from "@/lib/school/store";

import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { btn } from "./ui";

const MAIN_NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export const MORE_NAV = [
  { to: "/founder-message", label: "Founder's Message" },
  { to: "/facilities", label: "Facilities" },
  { to: "/faculty", label: "Faculty" },
  { to: "/events", label: "Activities & Events" },
  { to: "/notices", label: "Notices" },
] as const;

export function SiteHeader() {
  const { data } = useSite();
  const { settings } = data;
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });
  const phoneHref = callLink(settings.phone);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-primary-deep text-primary-foreground/85 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-2 text-xs font-medium">
          <p className="flex items-center gap-2">
            <Icon name="mapPin" className="h-3.5 w-3.5 text-accent" />
            {settings.address}
          </p>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2">
              <Icon name="phone" className="h-3.5 w-3.5 text-accent" />
              {phoneHref ? (
                <a href={phoneHref} className="hover:text-accent">
                  {settings.phone}
                </a>
              ) : (
                "Phone number to be added"
              )}
            </span>
            <span className="flex items-center gap-2">
              <Icon name="mail" className="h-3.5 w-3.5 text-accent" />
              {settings.email ? (
                <a href={`mailto:${settings.email}`} className="hover:text-accent">
                  {settings.email}
                </a>
              ) : (
                "Email to be added"
              )}
            </span>
          </div>
        </div>
      </div>
      <div className="border-b border-primary/10 bg-background/95 shadow-soft backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={`${settings.name} home`}>
            <Logo className="h-12 w-12 shrink-0" />
            <span className="min-w-0">
              <span className="block truncate font-display text-lg font-semibold leading-tight text-primary sm:text-xl">
                {settings.name}
              </span>
              <span className="block truncate text-[11px] font-semibold uppercase tracking-[0.16em] text-secondary-deep">
                Primary School · Indapur
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {MAIN_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                className="relative rounded-full px-3.5 py-2 text-sm font-semibold text-primary/80 hover:bg-muted hover:text-primary"
                activeProps={{
                  className: "bg-primary !text-primary-foreground hover:!bg-primary",
                  "aria-current": "page",
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link to="/admissions" className={`${btn.primary} hidden !px-5 !py-2.5 xl:inline-flex`}>
              Admission Enquiry
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground lg:hidden"
            >
              <Icon name={open ? "x" : "menu"} />
            </button>
          </div>
        </div>

        {open ? (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="fade-up max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-primary/10 bg-background px-5 pb-6 pt-3 lg:hidden"
          >
            <ul className="grid gap-1">
              {MAIN_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    activeOptions={{ exact: true }}
                    className="block rounded-xl px-4 py-3 text-base font-semibold text-primary hover:bg-muted"
                    activeProps={{
                      className: "bg-primary !text-primary-foreground",
                      "aria-current": "page",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 px-4 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-deep">
              More
            </p>
            <ul className="mt-1 grid grid-cols-2 gap-1">
              {MORE_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-primary/80 hover:bg-muted"
                    activeProps={{ className: "bg-muted !text-primary", "aria-current": "page" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/admissions" className={`${btn.primary} mt-5 w-full`}>
              Admission Enquiry
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
