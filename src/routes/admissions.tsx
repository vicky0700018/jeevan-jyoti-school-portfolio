import { createFileRoute } from "@tanstack/react-router";

import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Icon } from "@/components/site/Icon";
import { DemoBadge, PageBanner, SectionHeading } from "@/components/site/ui";
import { pageHead } from "@/lib/school/seo";
import { useSite } from "@/lib/school/store";

export const Route = createFileRoute("/admissions")({
  head: () => pageHead("Admissions", "Admission process, required documents, FAQs and a parent enquiry form."),
  component: AdmissionsPage,
});

function AdmissionsPage() {
  const { data } = useSite();
  return (
    <>
      <PageBanner crumb="Admissions" title="Admissions" text={data.admissions.intro} />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Process" title="How to apply" />
          <ol className="mt-8 space-y-5 border-l-2 border-accent pl-6">
            {data.admissionSteps.map((step, i) => (
              <li key={step.id} className="relative">
                <span className="absolute -left-[2.35rem] flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">{i + 1}</span>
                <h3 className="font-semibold text-primary">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-[2rem] border bg-card p-8 shadow-soft">
          <h2 className="text-2xl font-semibold text-primary">Documents required</h2>
          <ul className="mt-5 space-y-3">
            {data.documents.map((doc) => (
              <li key={doc.id} className="flex gap-3 text-sm text-primary">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-secondary-deep" />
                {doc.title}
              </li>
            ))}
          </ul>
          {data.admissions.note ? (
            <p className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <DemoBadge>Demo</DemoBadge>
              {data.admissions.note}
            </p>
          ) : null}
        </div>
      </section>
      <section className="bg-muted py-16">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHeading center eyebrow="FAQs" title="Questions parents ask" />
          <div className="mt-8 space-y-3">
            {data.faqs.map((faq) => (
              <details key={faq.id} className="group rounded-2xl bg-card p-5 shadow-soft">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-primary">
                  {faq.question}
                  <Icon name="chevronDown" className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-5 py-16">
        <SectionHeading eyebrow="Enquiry" title="Admission enquiry form" />
        <div className="mt-8 rounded-[2rem] border bg-card p-6 shadow-soft sm:p-8">
          <EnquiryForm type="Admission" />
        </div>
      </section>
    </>
  );
}
