import { createFileRoute } from "@tanstack/react-router";

import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Icon } from "@/components/site/Icon";
import { PageBanner, btn } from "@/components/site/ui";
import { callLink, externalLink } from "@/lib/school/links";
import { pageHead } from "@/lib/school/seo";
import { useSite } from "@/lib/school/store";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "School location in Indapur, Pune, contact details and an enquiry form."),
  component: ContactPage,
});

function ContactPage() {
  const { settings } = useSite().data;
  const phoneHref = callLink(settings.phone);
  const mapHref = externalLink(settings.mapUrl);
  return (
    <>
      <PageBanner crumb="Contact" title="Contact us" text="We would be glad to hear from you." />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-5">
          <div className="rounded-[2rem] bg-primary p-7 text-primary-foreground shadow-lift">
            <h2 className="text-2xl font-semibold text-accent">{settings.name}</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <Icon name="mapPin" className="h-5 w-5 shrink-0 text-accent" />
                {settings.address}
              </li>
              <li className="flex gap-3">
                <Icon name="phone" className="h-5 w-5 shrink-0 text-accent" />
                {phoneHref ? <a href={phoneHref} className="hover:underline">{settings.phone}</a> : "Phone number to be added"}
              </li>
              <li className="flex gap-3">
                <Icon name="mail" className="h-5 w-5 shrink-0 text-accent" />
                {settings.email ? <a href={`mailto:${settings.email}`} className="break-all hover:underline">{settings.email}</a> : "Email to be added"}
              </li>
            </ul>
            {mapHref ? (
              <a href={mapHref} target="_blank" rel="noopener noreferrer" className={`${btn.primary} mt-6`}>
                Open map of Indapur, Pune
                <Icon name="external" className="h-4 w-4" />
              </a>
            ) : null}
          </div>
          <p className="text-sm text-muted-foreground">
            The exact school address will be added once provided. The map link currently points to Indapur, Pune.
          </p>
        </div>
        <div className="rounded-[2rem] border bg-card p-6 shadow-soft sm:p-8">
          <h2 className="mb-6 text-2xl font-semibold text-primary">Send an enquiry</h2>
          <EnquiryForm type="General" />
        </div>
      </section>
    </>
  );
}
