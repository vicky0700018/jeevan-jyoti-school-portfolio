import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Modal } from "@/components/site/Modal";
import { EmptyState, PageBanner, SmartImage } from "@/components/site/ui";
import { formatDate } from "@/lib/school/links";
import { pageHead } from "@/lib/school/seo";
import { useSite } from "@/lib/school/store";
import { useToday } from "@/lib/school/useToday";

const FILTERS = ["upcoming", "past", "all"];

export const Route = createFileRoute("/events")({
  validateSearch: (search: Record<string, unknown>): { show?: string } => {
    const value = search["show"];
    return typeof value === "string" && FILTERS.includes(value) ? { show: value } : {};
  },
  head: () => pageHead("Activities & Events", "Upcoming and past school activities, celebrations and events."),
  component: EventsPage,
});

function EventsPage() {
  const { data } = useSite();
  const today = useToday();
  const show = Route.useSearch().show ?? "upcoming";
  const navigate = Route.useNavigate();
  const [openId, setOpenId] = useState<string | null>(null);
  const events = data.events
    .filter((e) => (show === "all" ? true : show === "past" ? e.date < today : e.date >= today))
    .toSorted((a, b) => (show === "upcoming" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
  const opened = data.events.find((e) => e.id === openId);
  return (
    <>
      <PageBanner crumb="Activities & Events" title="Activities & Events" text="Celebrations, sports, learning weeks and more." />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter events by date">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={show === f}
              onClick={() => void navigate({ search: { show: f }, replace: true, resetScroll: false })}
              className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${show === f ? "bg-primary text-primary-foreground" : "border bg-card text-primary hover:border-accent"}`}
            >
              {f}
            </button>
          ))}
        </div>
        {events.length === 0 ? (
          <div className="mt-10">
            <EmptyState title="No events to show" text="Try another filter." />
          </div>
        ) : (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <li key={event.id}>
                <button type="button" onClick={() => setOpenId(event.id)} className="group block h-full w-full overflow-hidden rounded-[2rem] border bg-card text-left shadow-soft hover:shadow-lift">
                  <SmartImage src={event.image} alt={event.title} className="aspect-[16/10] w-full object-cover" />
                  <span className="block p-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-accent-deep">
                      {formatDate(event.date)} · {event.category}
                    </span>
                    <span className="mt-1 block font-display text-xl font-semibold text-primary">{event.title}</span>
                    <span className="mt-1.5 block text-sm text-muted-foreground">{event.summary}</span>
                    <span className="mt-3 block text-sm font-bold text-secondary-deep">View details</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      {opened ? (
        <Modal title={opened.title} onClose={() => setOpenId(null)} wide>
          <SmartImage src={opened.image} alt={opened.title} className="aspect-[16/9] w-full rounded-2xl object-cover" />
          <p className="mt-4 text-sm font-bold text-accent-deep">
            {formatDate(opened.date)} · {opened.category} · {opened.location}
          </p>
          <p className="mt-3 leading-relaxed text-primary">{opened.details || opened.summary}</p>
        </Modal>
      ) : null}
    </>
  );
}
