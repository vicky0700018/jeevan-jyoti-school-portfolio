# Jeevan Jyoti School Portfolio

Build a premium, fully dynamic, responsive primary school portfolio demo website for Jeevan Jyoti Gurukul School. The website should feel welcoming to parents, visually engaging for children, and professional enough for a client presentation.

1. School information

- School name: Jeevan Jyoti Gurukul School
- Founder: Mr. Nitin Bansude
- Location: Indapur, Pune, Maharashtra
- School type: Primary school
- Phone: Use an editable demo placeholder.
- Email: Use an editable demo placeholder.
- Full address: Use Indapur, Pune, Maharashtra until the school provides the complete address.

Do not invent real contact details, affiliation, awards, enrollment figures or school history. Any sample content should be editable and clearly treated as demo data.

2. Strict technology requirements

- React + Vite + Tailwind CSS only.
- Use JavaScript and React state, with mock data and localStorage for demo persistence.
- Do not use any database, backend, Supabase, Firebase, MongoDB, Next.js or external UI libraries.
- Do not install additional libraries for icons, routing, animations, fonts or components. Use inline SVG, CSS transitions and React-based navigation with browser history.
- Build a working frontend demo, not just a static landing page.

3. Premium design and branding

Use an education-inspired palette:

- Deep navy "#142B49" for headings and navigation.
- Warm saffron "#F4A340" for highlights and primary actions.
- Teal "#168C88" for secondary accents.
- Soft cream "#FFF8ED" and white for backgrounds.

Create a refined school identity with a tasteful book-and-sunrise emblem as a temporary logo, replaceable through admin. Use smooth, readable typography, generous spacing, rounded image cards, subtle shadows, elegant section transitions and consistent buttons. Keep the design cheerful without making it look like a basic cartoon template.

Use polished Indian primary-school imagery: bright classrooms, children learning together, teachers, library activities, sports and school events. Avoid repetitive stock photos. Use accessible contrast, visible keyboard focus and reduced-motion support.

4. Navigation and separate pages

Create six main navigation tabs, each opening its own distinct page with a unique URL:

- Home — "/"
- About Us — "/about"
- Academics — "/academics"
- Admissions — "/admissions"
- Gallery — "/gallery"
- Contact — "/contact"

Also create dedicated pages for Founder’s Message, Facilities, Faculty, Activities and Events, and Notices. Link these from relevant home sections and footer quick links.

Important: Do not make every navigation item open Home. Each route must render its own page content. Highlight the active tab, support browser back/forward, and provide a responsive mobile menu. Home should preview all major sections with working “View More” links.

5. Home page

Hero banner

Create a premium full-width hero with a large, high-quality school classroom or campus banner image. Use a subtle dark overlay for readable text, with a second or third distinct slide showing learning and activities.

Suggested headline: “Learning with Joy, Growing with Values.”

Suggested supporting text: “Welcome to Jeevan Jyoti Gurukul School, a primary learning community in Indapur, Pune.”

Add working Explore Our School and Admission Enquiry buttons. Include accessible slider controls and make the images, text and buttons editable in admin. Ensure the hero is visually strong on desktop and mobile.

Home sections

Include:

- Welcome to the school with an image and a short introduction.
- Founder’s message with Mr. Nitin Bansude’s name, editable message and optional photo placeholder.
- Learning approach and primary academics, with editable grade and subject cards.
- School facilities preview, such as library, classrooms, activity spaces and play areas, using illustrative demo content.
- Holistic development: arts, sports, creativity, values and environmental awareness.
- Latest notices and upcoming events with dates and categories.
- School gallery preview with a working image lightbox.
- Parent testimonials using clearly labeled sample entries.
- Admissions call-to-action and contact details.

Use varied layouts, image-led storytelling and subtle motion instead of repeating identical cards throughout the page. Avoid fake statistics; use optional editable demo metrics only if clearly labeled.

6. Dedicated pages

- About: School introduction, vision, mission, values, founder’s message and learning philosophy.
- Academics: Editable primary-grade cards, subjects, teaching approach and activity-based learning. Do not claim a specific board or curriculum unless provided.
- Admissions: Editable admission process, required documents, FAQs and a parent enquiry form.
- Gallery: Category filters, image grid, full-size lightbox and next/previous controls.
- Facilities: Image-led facility descriptions.
- Faculty: Editable teacher profile cards with sample names and roles clearly marked as demo.
- Activities and Events: Upcoming and past events, date filters and event detail views.
- Notices: Searchable announcements with dates, categories and detail views.
- Contact: School location, editable phone/email, enquiry form and a map link for Indapur, Pune until the exact address is provided.

7. Admin login and dashboard

Create "/admin/login" and "/admin" with a separate polished dashboard. Add an Admin Login redirect link in the public footer, not in the main navigation.

Use these visible demo credentials on the login screen:

- Username: "admin"
- Password: "School@123"

Add a one-click Auto Fill Demo Credentials button, show/hide password toggle, validation, login, logout and session persistence. Clearly label authentication as demo-only; do not imply that client-side login is production security.

Admin dashboard should have a sidebar, summary cards, quick actions, search and mobile-friendly navigation. Provide working create, view, edit and delete actions with eye, pencil and trash inline SVG icons, confirmation dialogs and success/error messages.

Admin must manage:

- School name, logo, address, phone, email and social links.
- Hero banners, headings, descriptions and CTA links.
- About content, founder profile and message.
- Academics, grades, subjects and teaching approach.
- Admissions information, FAQs and enquiry records.
- Facilities, faculty, activities, events and notices.
- Gallery categories, images, captions and alt text.
- Testimonials, homepage sections and footer content.
- Contact and general enquiries with status: New, Contacted, Resolved.

Changes must immediately appear on public pages and persist in localStorage after refresh. Add a confirmed reset-to-demo-data action. Forms should validate inputs and handle empty states. Enquiries are stored only in the current browser; do not claim they are sent to a server or email.

8. Floating contact buttons

Place three polished floating buttons at the bottom-right: Instagram, WhatsApp and Call. Use inline SVG icons, tooltips and accessible labels. Make links editable in admin and keep the buttons clear of mobile navigation and page content. Use a prefilled admission enquiry message for WhatsApp. Until real contact details are entered, show a friendly setup message instead of linking to an invented number or account.

9. Images and Vercel deployment

Prepare approximately 18 distinct images: 3 hero banners, 3 school/about images, 4 academic or facility images, and 8 gallery/activity images. Use school-appropriate visuals and do not present stock portraits as actual staff or students.

Use locally bundled, optimized images in "public/images" wherever possible, with stable file names and correct case. Avoid temporary preview URLs, expiring links, localhost paths and hotlink-only dependencies. If image generation or downloading is unavailable, use reliable image placeholders and provide a clear replacement list rather than leaving broken images.

Add lazy loading below the fold, descriptive alt text, fallback images and image previews in admin. For demo admin image editing, support image URLs and size-limited local uploads with clear localStorage capacity handling.

Configure Vercel deployment:

- Build command: "npm run build"
- Output directory: "dist"
- Add a "vercel.json" SPA rewrite for direct page URLs and refreshes.
- Verify all hero, gallery and card images in the production build and deployed site, including mobile.
- Check asset paths, filename capitalization and image loading after deployment.
- Verify all routes, admin login, auto-fill, CRUD, forms and floating links. Run the build and fix errors before completion. Do not claim live verification unless it was actually performed.

10. Footer and final quality checks

Create a premium footer with school branding, quick links, academics, admissions, gallery, contact information, social links and the Admin Login link.

Include this exact credit:

Designed and development by SOSynch Ai Tech

Before finishing, test every button, menu, page, image, form and admin action. No dead links, empty sections, broken images, duplicated Home routes or nonfunctional controls. The final result should feel like a complete, polished primary-school website ready for a client demo.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/820343d8-4813-4d40-a762-975b92156e86).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
