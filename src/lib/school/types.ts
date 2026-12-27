export type FieldValue = string | boolean;
export type Fields = Record<string, FieldValue>;
export type Row = { id: string } & Fields;

export type Settings = {
  name: string;
  tagline: string;
  logo: string;
  address: string;
  phone: string;
  email: string;
  mapUrl: string;
  whatsapp: string;
  whatsappMessage: string;
  instagram: string;
  facebook: string;
  youtube: string;
  footerAbout: string;
  footerNote: string;
};

export type HomeContent = {
  welcomeTitle: string;
  welcomeText: string;
  welcomeImage: string;
  welcomeImageAlt: string;
  academicsIntro: string;
  facilitiesIntro: string;
  holisticIntro: string;
  holisticImage: string;
  ctaTitle: string;
  ctaText: string;
  showWelcome: boolean;
  showFounder: boolean;
  showAcademics: boolean;
  showFacilities: boolean;
  showHolistic: boolean;
  showNotices: boolean;
  showGallery: boolean;
  showTestimonials: boolean;
  showCta: boolean;
};

export type AboutContent = {
  intro: string;
  image: string;
  imageAlt: string;
  image2: string;
  image2Alt: string;
  vision: string;
  mission: string;
  philosophy: string;
};

export type Founder = {
  name: string;
  role: string;
  photo: string;
  shortMessage: string;
  message: string;
  note: string;
};

export type AcademicsContent = {
  intro: string;
  approachText: string;
  activityText: string;
  image: string;
  imageAlt: string;
  note: string;
};

export type AdmissionsContent = {
  intro: string;
  note: string;
  image: string;
  imageAlt: string;
};

export type HeroSlide = {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  heading: string;
  text: string;
  cta1Label: string;
  cta1Link: string;
  cta2Label: string;
  cta2Link: string;
};
export type TitleText = { id: string; title: string; text: string };
export type Grade = { id: string; name: string; ageGroup: string; description: string };
export type Subject = { id: string; name: string; description: string };
export type Holistic = { id: string; title: string; text: string; icon: string };
export type DocumentItem = { id: string; title: string };
export type Faq = { id: string; question: string; answer: string };
export type Facility = { id: string; title: string; text: string; image: string; alt: string };
export type FacultyMember = { id: string; name: string; role: string; bio: string; photo: string };
export type SchoolEvent = {
  id: string;
  title: string;
  date: string;
  category: string;
  location: string;
  summary: string;
  details: string;
  image: string;
};
export type Notice = { id: string; title: string; date: string; category: string; body: string };
export type GalleryCategory = { id: string; name: string };
export type GalleryImage = {
  id: string;
  image: string;
  caption: string;
  alt: string;
  category: string;
};
export type Testimonial = { id: string; name: string; relation: string; quote: string };
export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  email: string;
  type: string;
  grade: string;
  message: string;
  status: string;
  date: string;
};

export type SiteData = {
  settings: Settings;
  home: HomeContent;
  about: AboutContent;
  founder: Founder;
  academics: AcademicsContent;
  admissions: AdmissionsContent;
  heroSlides: HeroSlide[];
  values: TitleText[];
  grades: Grade[];
  subjects: Subject[];
  approach: TitleText[];
  holistic: Holistic[];
  admissionSteps: TitleText[];
  documents: DocumentItem[];
  faqs: Faq[];
  facilities: Facility[];
  faculty: FacultyMember[];
  events: SchoolEvent[];
  notices: Notice[];
  galleryCategories: GalleryCategory[];
  gallery: GalleryImage[];
  testimonials: Testimonial[];
  enquiries: Enquiry[];
};

export const SINGLE_KEYS = [
  "settings",
  "home",
  "about",
  "founder",
  "academics",
  "admissions",
] as const;
export const LIST_KEYS = [
  "heroSlides",
  "values",
  "grades",
  "subjects",
  "approach",
  "holistic",
  "admissionSteps",
  "documents",
  "faqs",
  "facilities",
  "faculty",
  "events",
  "notices",
  "galleryCategories",
  "gallery",
  "testimonials",
  "enquiries",
] as const;
export type SingleKey = (typeof SINGLE_KEYS)[number];
export type ListKey = (typeof LIST_KEYS)[number];
