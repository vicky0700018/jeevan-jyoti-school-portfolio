import { createFileRoute } from "@tanstack/react-router";

import { PageBanner, Paragraphs, Reveal, SectionHeading, SmartImage, ViewMore } from "@/components/site/ui";
import { pageHead } from "@/lib/school/seo";
import { useSite } from "@/lib/school/store";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us", "Our school's introduction, vision, mission, values and learning philosophy."),
  component: AboutPage,
});

function AboutPage() {
  const { data } = useSite();
  const { about, founder } = data;
  return (
    <>
      <PageBanner crumb="About Us" title="About our school" text="A primary learning community in Indapur, Pune." />
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2">
        <Reveal>
          <SectionHeading eyebrow="Who we are" title={data.settings.name} />
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{about.intro}</p>
        </Reveal>
        <Reveal delay={120} className="grid grid-cols-2 gap-4">
          <SmartImage src={about.image} alt={about.imageAlt} className="aspect-[3/4] w-full rounded-[2rem] object-cover shadow-lift" />
          <SmartImage src={about.image2} alt={about.image2Alt} className="mt-10 aspect-[3/4] w-full rounded-[2rem] object-cover shadow-lift" />
        </Reveal>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-[2rem] bg-primary p-8 text-primary-foreground shadow-lift">
            <h2 className="text-2xl font-semibold text-accent">Our Vision</h2>
            <p className="mt-3 text-lg leading-relaxed">{about.vision}</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="h-full rounded-[2rem] bg-secondary-deep p-8 text-secondary-foreground shadow-lift">
            <h2 className="text-2xl font-semibold">Our Mission</h2>
            <p className="mt-3 text-lg leading-relaxed">{about.mission}</p>
          </div>
        </Reveal>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionHeading eyebrow="Our values" title="What we stand for" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.values.map((value, i) => (
            <li key={value.id} className="rounded-3xl border bg-card p-6 shadow-soft">
              <span className="font-display text-3xl font-semibold text-accent-deep">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-xl font-semibold text-primary">{value.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{value.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-muted">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Learning philosophy" title="How children learn here" />
            <Paragraphs text={about.philosophy} className="mt-5 text-lg leading-relaxed text-muted-foreground" />
          </div>
          <div className="rounded-[2rem] bg-card p-8 shadow-soft">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-deep">Founder's Message</p>
            <blockquote className="mt-3 font-display text-2xl leading-snug text-primary">{founder.shortMessage}</blockquote>
            <p className="mt-4 font-semibold text-primary">
              {founder.name}, <span className="text-muted-foreground">{founder.role}</span>
            </p>
            <div className="mt-5">
              <ViewMore to="/founder-message" label="Read the full message" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
