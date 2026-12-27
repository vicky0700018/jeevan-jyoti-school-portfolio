import { createFileRoute } from "@tanstack/react-router";

import { DemoBadge, EmptyState, PageBanner, Reveal, SmartImage } from "@/components/site/ui";
import { pageHead } from "@/lib/school/seo";
import { useSite } from "@/lib/school/store";

export const Route = createFileRoute("/facilities")({
  head: () => pageHead("Facilities", "Classrooms, library, activity spaces and play areas for young learners."),
  component: FacilitiesPage,
});

function FacilitiesPage() {
  const { data } = useSite();
  return (
    <>
      <PageBanner crumb="Facilities" title="Facilities" text={data.home.facilitiesIntro} />
      <section className="mx-auto max-w-6xl space-y-16 px-5 py-16">
        <DemoBadge>Illustrative demo content</DemoBadge>
        {data.facilities.length === 0 ? <EmptyState title="No facilities listed yet" text="Facilities will appear here once added." /> : null}
        {data.facilities.map((facility, i) => (
          <Reveal key={facility.id}>
            <article className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
              <SmartImage
                src={facility.image}
                alt={facility.alt}
                className={`aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-lift ${i % 2 === 1 ? "md:order-2" : ""}`}
              />
              <div>
                <p className="font-display text-5xl font-semibold text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-2 text-3xl font-semibold text-primary">{facility.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{facility.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}
