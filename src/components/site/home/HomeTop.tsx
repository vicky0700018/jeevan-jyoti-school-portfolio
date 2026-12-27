import { useSite } from "@/lib/school/store";

import { Icon } from "../Icon";
import { Avatar, DemoBadge, Reveal, SectionHeading, SmartImage, ViewMore } from "../ui";

export function WelcomeSection() {
  const { data } = useSite();
  const { home, settings } = data;
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:py-28">
      <Reveal className="relative">
        <div aria-hidden="true" className="absolute -left-4 -top-4 h-full w-full rounded-[2.5rem] border-2 border-accent" />
        <SmartImage
          src={home.welcomeImage}
          alt={home.welcomeImageAlt}
          className="relative aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-lift"
        />
        <div className="absolute -bottom-6 right-4 flex items-center gap-3 rounded-2xl bg-card px-5 py-4 shadow-lift sm:right-8">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary/15 text-secondary-deep">
            <Icon name="mapPin" />
          </span>
          <span>
            <span className="block text-[11px] font-bold uppercase tracking-widest text-accent-deep">Primary School</span>
            <span className="block font-display text-base font-semibold text-primary">{settings.address}</span>
          </span>
        </div>
      </Reveal>
      <Reveal delay={120}>
        <SectionHeading eyebrow="Welcome to our school" title={home.welcomeTitle} />
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{home.welcomeText}</p>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2">
          {data.values.slice(0, 4).map((value) => (
            <li key={value.id} className="flex items-center gap-3 text-sm font-semibold text-primary">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Icon name="check" className="h-3.5 w-3.5" />
              </span>
              {value.title}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <ViewMore to="/about" label="More about our school" />
        </div>
      </Reveal>
    </section>
  );
}

export function FounderSection() {
  const { data } = useSite();
  const { founder } = data;
  return (
    <section className="bg-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[auto_1fr] md:items-center md:gap-16">
        <Reveal className="flex flex-col items-center text-center md:items-start md:text-left">
          <div className="rounded-full bg-card p-2 shadow-lift">
            <Avatar name={founder.name} photo={founder.photo} className="h-40 w-40 text-5xl sm:h-48 sm:w-48" />
          </div>
          <p className="mt-5 font-display text-2xl font-semibold text-primary">{founder.name}</p>
          <p className="text-sm font-bold uppercase tracking-widest text-secondary-deep">{founder.role}</p>
        </Reveal>
        <Reveal delay={120}>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-accent-deep">Founder's Message</p>
          <Icon name="quote" className="h-10 w-10 text-accent" />
          <blockquote className="mt-3 font-display text-2xl font-medium leading-snug text-primary text-balance sm:text-3xl">
            {founder.shortMessage}
          </blockquote>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <ViewMore to="/founder-message" label="Read the full message" />
            {founder.note ? <DemoBadge>Sample message</DemoBadge> : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function AcademicsSection() {
  const { data } = useSite();
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
      <Reveal className="lg:sticky lg:top-32 lg:self-start">
        <SectionHeading
          eyebrow="Learning approach"
          title="Strong foundations for the primary years"
          text={data.home.academicsIntro}
        />
        <ul className="mt-7 flex flex-wrap gap-2">
          {data.subjects.map((subject) => (
            <li
              key={subject.id}
              className="rounded-full border border-secondary/30 bg-card px-4 py-2 text-sm font-semibold text-secondary-deep"
            >
              {subject.name}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <ViewMore to="/academics" label="Explore academics" />
        </div>
      </Reveal>
      <ol className="space-y-4">
        {data.grades.map((grade, i) => (
          <li key={grade.id}>
            <Reveal delay={i * 60}>
              <div className="group flex gap-5 rounded-3xl border bg-card p-5 shadow-soft hover:-translate-y-1 hover:border-accent hover:shadow-lift sm:p-6">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary font-display text-xl font-semibold text-accent group-hover:bg-accent group-hover:text-accent-foreground">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="text-xl font-semibold text-primary">{grade.name}</h3>
                    <span className="text-xs font-bold uppercase tracking-wider text-accent-deep">{grade.ageGroup}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{grade.description}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function FacilitiesSection() {
  const { data } = useSite();
  const items = data.facilities.slice(0, 4);
  return (
    <section className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading eyebrow="Our campus" title="Spaces made for young learners" text={data.home.facilitiesIntro} />
          </Reveal>
          <ViewMore to="/facilities" label="View all facilities" />
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3 md:grid-rows-2">
          {items.map((facility, i) => (
            <Reveal
              key={facility.id}
              delay={i * 80}
              className={i === 0 ? "md:col-span-2 md:row-span-2" : i === 3 ? "md:col-span-3 lg:col-span-1" : ""}
            >
              <figure className="group relative h-full min-h-64 overflow-hidden rounded-[2rem] shadow-soft">
                <SmartImage
                  src={facility.image}
                  alt={facility.alt}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-primary-deep/90 via-primary-deep/20 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground">
                  <h3 className={`font-semibold ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>{facility.title}</h3>
                  {i === 0 ? (
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-primary-foreground/85">{facility.text}</p>
                  ) : null}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
