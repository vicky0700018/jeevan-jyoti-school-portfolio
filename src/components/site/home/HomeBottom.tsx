import { Link } from "@tanstack/react-router";
import { useState } from "react";

import { callLink, dateParts, formatDate } from "@/lib/school/links";
import { useSite } from "@/lib/school/store";
import { useToday } from "@/lib/school/useToday";

import { Icon, isIconName } from "../Icon";
import { Lightbox } from "../Lightbox";
import { DemoBadge, EmptyState, Reveal, SectionHeading, SmartImage, ViewMore, btn } from "../ui";

export function HolisticSection() {
  const { data } = useSite();
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div aria-hidden="true" className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-secondary/25 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:py-28">
        <Reveal>
          <SectionHeading light eyebrow="Holistic development" title="Growing in every direction" text={data.home.holisticIntro} />
          <ul className="mt-9 space-y-5">
            {data.holistic.map((item) => (
              <li key={item.id} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <Icon name={isIconName(item.icon) ? item.icon : "star"} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-primary-foreground/75">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/events" className={`${btn.primary} mt-9`}>
            Activities & Events
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </Reveal>
        <Reveal delay={120} className="relative">
          <SmartImage
            src={data.home.holisticImage}
            alt="Students taking part in a school activity"
            className="aspect-[4/5] w-full rounded-t-full rounded-b-[2.5rem] object-cover shadow-lift ring-4 ring-accent/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

export function NoticesEventsSection() {
  const { data } = useSite();
  const today = useToday();
  const notices = data.notices.toSorted((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const upcoming = data.events
    .filter((event) => event.date >= today)
    .toSorted((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);
  const events =
    upcoming.length > 0 ? upcoming : data.events.toSorted((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2 lg:py-28">
      <Reveal>
        <div className="flex items-end justify-between gap-4">
          <SectionHeading eyebrow="Notice board" title="Latest notices" />
          <ViewMore to="/notices" label="All notices" />
        </div>
        {notices.length === 0 ? (
          <div className="mt-8">
            <EmptyState title="No notices yet" text="New announcements will appear here." />
          </div>
        ) : (
          <ul className="mt-8 divide-y rounded-3xl border bg-card shadow-soft">
            {notices.map((notice) => (
              <li key={notice.id}>
                <Link to="/notices" className="group flex items-start gap-4 p-5 hover:bg-background">
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/25 text-primary">
                    <Icon name="bell" className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold leading-snug text-primary group-hover:text-secondary-deep">
                      {notice.title}
                    </span>
                    <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-muted-foreground">
                      <span>{formatDate(notice.date)}</span>
                      <span className="rounded-full bg-secondary/15 px-2.5 py-0.5 text-secondary-deep">{notice.category}</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Reveal>

      <Reveal delay={120}>
        <div className="flex items-end justify-between gap-4">
          <SectionHeading eyebrow="Calendar" title={upcoming.length > 0 ? "Upcoming events" : "Recent events"} />
          <ViewMore to="/events" label="All events" />
        </div>
        {events.length === 0 ? (
          <div className="mt-8">
            <EmptyState title="No events yet" text="School events will appear here." />
          </div>
        ) : (
          <ul className="mt-8 space-y-4">
            {events.map((event) => {
              const d = dateParts(event.date);
              return (
                <li key={event.id}>
                  <Link
                    to="/events"
                    className="group flex gap-5 rounded-3xl border bg-card p-4 shadow-soft hover:-translate-y-1 hover:border-accent hover:shadow-lift"
                  >
                    <span className="flex w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-primary py-3 text-primary-foreground">
                      <span className="font-display text-3xl font-semibold leading-none text-accent">{d.day}</span>
                      <span className="mt-1 text-xs font-bold uppercase tracking-widest">
                        {d.month} {d.year}
                      </span>
                    </span>
                    <span className="min-w-0 self-center">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-accent-deep">{event.category}</span>
                      <span className="block font-display text-lg font-semibold leading-snug text-primary">{event.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{event.summary}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </Reveal>
    </section>
  );
}

export function GalleryPreviewSection() {
  const { data } = useSite();
  const [open, setOpen] = useState<number | null>(null);
  const images = data.gallery.slice(0, 6);
  if (images.length === 0) return null;
  const spans = ["md:col-span-2 md:row-span-2", "", "", "", "", "md:col-span-2"];
  return (
    <section className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading eyebrow="School gallery" title="Moments from school life" text="Tap any picture to see it full size." />
          </Reveal>
          <ViewMore to="/gallery" label="View full gallery" />
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:auto-rows-[200px] md:grid-cols-4">
          {images.map((image, i) => (
            <Reveal key={image.id} delay={i * 60} className={spans[i] ?? ""}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View image: ${image.caption}`}
                className="group relative block aspect-square h-full w-full overflow-hidden rounded-3xl shadow-soft md:aspect-auto"
              >
                <SmartImage
                  src={image.image}
                  alt={image.alt}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-end bg-linear-to-t from-primary-deep/85 via-transparent to-transparent p-4 text-left text-sm font-semibold text-primary-foreground opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  {image.caption}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {open !== null ? (
        <Lightbox images={images} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
      ) : null}
    </section>
  );
}

export function TestimonialsSection() {
  const { data } = useSite();
  if (data.testimonials.length === 0) return null;
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
      <Reveal className="flex flex-col items-center gap-4">
        <SectionHeading center eyebrow="Parents' voices" title="What families say about us" />
        <DemoBadge>Sample testimonials for the demo</DemoBadge>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {data.testimonials.slice(0, 3).map((item, i) => (
          <Reveal key={item.id} delay={i * 100} className={i === 1 ? "md:translate-y-8" : ""}>
            <figure className="flex h-full flex-col rounded-[2rem] border bg-card p-7 shadow-soft">
              <Icon name="quote" className="h-8 w-8 text-accent" />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-primary">“{item.quote}”</blockquote>
              <figcaption className="mt-6 border-t pt-4">
                <span className="block font-display text-lg font-semibold text-primary">{item.name}</span>
                <span className="text-sm text-muted-foreground">{item.relation}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function CtaSection() {
  const { data } = useSite();
  const { home, settings } = data;
  const phoneHref = callLink(settings.phone);
  return (
    <section className="mx-auto max-w-6xl px-5 pt-12">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-accent px-7 py-12 text-accent-foreground shadow-lift sm:px-14 sm:py-16">
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[28px] border-card/25" />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-semibold leading-tight text-balance sm:text-4xl">{home.ctaTitle}</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-primary/85">{home.ctaText}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/admissions" className={btn.navy}>
                  Admission Enquiry
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Link>
                <Link to="/contact" className={`${btn.outline} !border-primary/40 !bg-transparent`}>
                  Contact Us
                </Link>
              </div>
            </div>
            <ul className="space-y-4 rounded-3xl bg-card/60 p-6 text-sm font-semibold backdrop-blur-sm">
              <li className="flex items-center gap-3">
                <Icon name="mapPin" className="h-5 w-5 shrink-0" />
                {settings.address}
              </li>
              <li className="flex items-center gap-3">
                <Icon name="phone" className="h-5 w-5 shrink-0" />
                {phoneHref ? <a href={phoneHref} className="hover:underline">{settings.phone}</a> : "Phone number to be added"}
              </li>
              <li className="flex items-center gap-3">
                <Icon name="mail" className="h-5 w-5 shrink-0" />
                {settings.email ? (
                  <a href={`mailto:${settings.email}`} className="break-all hover:underline">{settings.email}</a>
                ) : (
                  "Email to be added"
                )}
              </li>
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
