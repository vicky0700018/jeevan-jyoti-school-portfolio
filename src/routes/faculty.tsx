import { createFileRoute } from "@tanstack/react-router";

import { Avatar, DemoBadge, EmptyState, PageBanner } from "@/components/site/ui";
import { pageHead } from "@/lib/school/seo";
import { useSite } from "@/lib/school/store";

export const Route = createFileRoute("/faculty")({
  head: () => pageHead("Faculty", "The teachers who guide our primary students."),
  component: FacultyPage,
});

function FacultyPage() {
  const { data } = useSite();
  return (
    <>
      <PageBanner crumb="Faculty" title="Our teachers" text="Caring teachers who know and guide every child." />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <DemoBadge>Sample profiles, not actual staff</DemoBadge>
        {data.faculty.length === 0 ? (
          <div className="mt-8">
            <EmptyState title="No teacher profiles yet" text="Profiles will appear here once added." />
          </div>
        ) : (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.faculty.map((member) => (
              <li key={member.id} className="rounded-[2rem] border bg-card p-7 text-center shadow-soft">
                <Avatar name={member.name} photo={member.photo} className="mx-auto h-24 w-24 text-2xl" />
                <h2 className="mt-4 text-xl font-semibold text-primary">{member.name}</h2>
                <p className="text-sm font-bold text-secondary-deep">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
