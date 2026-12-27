import { createFileRoute } from "@tanstack/react-router";

import { DemoBadge, PageBanner, Reveal, SectionHeading, SmartImage } from "@/components/site/ui";
import { pageHead } from "@/lib/school/seo";
import { useSite } from "@/lib/school/store";

export const Route = createFileRoute("/academics")({
  head: () => pageHead("Academics", "Primary classes, subjects and our activity-based teaching approach."),
  component: AcademicsPage,
});

function AcademicsPage() {
  const { data } = useSite();
  const { academics } = data;
  return (
    <>
      <PageBanner crumb="Academics" title="Academics" text={academics.intro} />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionHeading eyebrow="Primary classes" title="Classes we offer" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.grades.map((grade) => (
            <li key={grade.id} className="rounded-3xl border bg-card p-6 shadow-soft hover:border-accent">
              <p className="text-xs font-bold uppercase tracking-wider text-accent-deep">{grade.ageGroup}</p>
              <h3 className="mt-1 text-2xl font-semibold text-primary">{grade.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{grade.description}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-card py-16">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading eyebrow="Subjects" title="What children learn" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.subjects.map((subject) => (
              <li key={subject.id} className="rounded-2xl bg-background p-5">
                <h3 className="text-lg font-semibold text-secondary-deep">{subject.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{subject.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2">
        <Reveal>
          <SmartImage src={academics.image} alt={academics.imageAlt} className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-lift" />
        </Reveal>
        <div>
          <SectionHeading eyebrow="Teaching approach" title="How we teach" text={academics.approachText} />
          <ol className="mt-7 space-y-4">
            {data.approach.map((item, i) => (
              <li key={item.id} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-accent-foreground">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-primary">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5">
        <div className="rounded-[2.5rem] bg-primary p-8 text-primary-foreground sm:p-12">
          <h2 className="text-3xl font-semibold text-accent">Activity-based learning</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed">{academics.activityText}</p>
        </div>
        {academics.note ? (
          <p className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <DemoBadge>Demo</DemoBadge>
            {academics.note}
          </p>
        ) : null}
      </section>
    </>
  );
}
