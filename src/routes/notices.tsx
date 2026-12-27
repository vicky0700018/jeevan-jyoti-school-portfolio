import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { inputClass } from "@/components/site/EnquiryForm";
import { Modal } from "@/components/site/Modal";
import { EmptyState, PageBanner } from "@/components/site/ui";
import { formatDate } from "@/lib/school/links";
import { pageHead } from "@/lib/school/seo";
import { useSite } from "@/lib/school/store";

export const Route = createFileRoute("/notices")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const value = search["q"];
    return typeof value === "string" && value ? { q: value } : {};
  },
  head: () => pageHead("Notices", "School announcements with dates and categories."),
  component: NoticesPage,
});

function NoticesPage() {
  const { data } = useSite();
  const q = Route.useSearch().q ?? "";
  const navigate = Route.useNavigate();
  const [openId, setOpenId] = useState<string | null>(null);
  const term = q.trim().toLowerCase();
  const notices = data.notices
    .filter((n) => !term || `${n.title} ${n.category} ${n.body}`.toLowerCase().includes(term))
    .toSorted((a, b) => b.date.localeCompare(a.date));
  const opened = data.notices.find((n) => n.id === openId);
  return (
    <>
      <PageBanner crumb="Notices" title="Notice board" text="Announcements for parents and students." />
      <section className="mx-auto max-w-3xl px-5 py-16">
        <label htmlFor="notice-search" className="mb-1.5 block text-sm font-semibold text-primary">
          Search notices
        </label>
        <input
          id="notice-search"
          type="search"
          className={inputClass}
          value={q}
          placeholder="Type a word, such as admission"
          onChange={(e) => void navigate({ search: e.target.value ? { q: e.target.value } : {}, replace: true, resetScroll: false })}
        />
        {notices.length === 0 ? (
          <div className="mt-8">
            <EmptyState title="No notices found" text="Try a different search word." />
          </div>
        ) : (
          <ul className="mt-8 space-y-4">
            {notices.map((notice) => (
              <li key={notice.id}>
                <button type="button" onClick={() => setOpenId(notice.id)} className="block w-full rounded-3xl border bg-card p-5 text-left shadow-soft hover:border-accent">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent-deep">
                    {formatDate(notice.date)} · {notice.category}
                  </span>
                  <span className="mt-1 block font-display text-xl font-semibold text-primary">{notice.title}</span>
                  <span className="mt-1 line-clamp-2 block text-sm text-muted-foreground">{notice.body}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      {opened ? (
        <Modal title={opened.title} onClose={() => setOpenId(null)}>
          <p className="text-sm font-bold text-accent-deep">
            {formatDate(opened.date)} · {opened.category}
          </p>
          <p className="mt-3 leading-relaxed text-primary">{opened.body}</p>
        </Modal>
      ) : null}
    </>
  );
}
