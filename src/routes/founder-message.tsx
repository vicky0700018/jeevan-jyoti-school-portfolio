import { createFileRoute } from "@tanstack/react-router";

import { Avatar, DemoBadge, PageBanner, Paragraphs } from "@/components/site/ui";
import { pageHead } from "@/lib/school/seo";
import { useSite } from "@/lib/school/store";

export const Route = createFileRoute("/founder-message")({
  head: () => pageHead("Founder's Message", "A message from Mr. Nitin Bansude, founder of the school."),
  component: FounderPage,
});

function FounderPage() {
  const { founder } = useSite().data;
  return (
    <>
      <PageBanner crumb="Founder's Message" title="Founder's Message" text={founder.shortMessage} />
      <section className="mx-auto grid max-w-5xl gap-10 px-5 py-16 md:grid-cols-[auto_1fr]">
        <div className="text-center">
          <Avatar name={founder.name} photo={founder.photo} className="mx-auto h-44 w-44 text-5xl" />
          <p className="mt-4 font-display text-2xl font-semibold text-primary">{founder.name}</p>
          <p className="text-sm font-bold uppercase tracking-widest text-secondary-deep">{founder.role}</p>
        </div>
        <div className="rounded-[2rem] border bg-card p-8 shadow-soft">
          <Paragraphs text={founder.message} className="text-lg leading-relaxed text-primary/90" />
          {founder.note ? (
            <p className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <DemoBadge>Demo</DemoBadge>
              {founder.note}
            </p>
          ) : null}
        </div>
      </section>
    </>
  );
}
