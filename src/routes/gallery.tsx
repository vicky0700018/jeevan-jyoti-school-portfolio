import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Lightbox } from "@/components/site/Lightbox";
import { EmptyState, PageBanner, SmartImage } from "@/components/site/ui";
import { pageHead } from "@/lib/school/seo";
import { useSite } from "@/lib/school/store";

export const Route = createFileRoute("/gallery")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const value = search["category"];
    return typeof value === "string" && value ? { category: value } : {};
  },
  head: () => pageHead("Gallery", "Photos of classroom learning, sports, arts and school events."),
  component: GalleryPage,
});

function GalleryPage() {
  const { data } = useSite();
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [open, setOpen] = useState<number | null>(null);
  const images = category ? data.gallery.filter((image) => image.category === category) : data.gallery;
  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold ${active ? "bg-primary text-primary-foreground" : "border bg-card text-primary hover:border-accent"}`;
  const pick = (name?: string) => {
    setOpen(null);
    void navigate({ search: name ? { category: name } : {}, replace: true, resetScroll: false });
  };
  return (
    <>
      <PageBanner crumb="Gallery" title="School gallery" text="Moments from classrooms, the playground and school celebrations." />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button type="button" aria-pressed={!category} className={chip(!category)} onClick={() => pick()}>
            All
          </button>
          {data.galleryCategories.map((c) => (
            <button key={c.id} type="button" aria-pressed={category === c.name} className={chip(category === c.name)} onClick={() => pick(c.name)}>
              {c.name}
            </button>
          ))}
        </div>
        {images.length === 0 ? (
          <div className="mt-10">
            <EmptyState title="No images here yet" text="Pictures in this category will appear once added." />
          </div>
        ) : (
          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {images.map((image, i) => (
              <li key={image.id}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`View image: ${image.caption}`}
                  className="group block w-full overflow-hidden rounded-3xl bg-card text-left shadow-soft hover:shadow-lift"
                >
                  <SmartImage src={image.image} alt={image.alt} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="block p-4">
                    <span className="block text-sm font-semibold text-primary">{image.caption}</span>
                    <span className="text-xs font-bold uppercase tracking-wider text-accent-deep">{image.category}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      {open !== null ? <Lightbox images={images} index={open} onChange={setOpen} onClose={() => setOpen(null)} /> : null}
    </>
  );
}
