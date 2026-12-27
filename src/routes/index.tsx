import { createFileRoute } from "@tanstack/react-router";

import { HeroSlider } from "@/components/site/HeroSlider";
import {
  CtaSection,
  GalleryPreviewSection,
  HolisticSection,
  NoticesEventsSection,
  TestimonialsSection,
} from "@/components/site/home/HomeBottom";
import {
  AcademicsSection,
  FacilitiesSection,
  FounderSection,
  WelcomeSection,
} from "@/components/site/home/HomeTop";
import { pageHead } from "@/lib/school/seo";
import { useSite } from "@/lib/school/store";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Primary School in Indapur, Pune",
      "Jeevan Jyoti Gurukul School is a primary learning community in Indapur, Pune, Maharashtra. Learning with joy, growing with values.",
    ),
  component: HomePage,
});

function HomePage() {
  const { data } = useSite();
  const { home } = data;
  return (
    <>
      <HeroSlider />
      {home.showWelcome ? <WelcomeSection /> : null}
      {home.showFounder ? <FounderSection /> : null}
      {home.showAcademics ? <AcademicsSection /> : null}
      {home.showFacilities ? <FacilitiesSection /> : null}
      {home.showHolistic ? <HolisticSection /> : null}
      {home.showNotices ? <NoticesEventsSection /> : null}
      {home.showGallery ? <GalleryPreviewSection /> : null}
      {home.showTestimonials ? <TestimonialsSection /> : null}
      {home.showCta ? <CtaSection /> : null}
    </>
  );
}
