import type { SiteData } from "./types";

// Demo content only. Everything here is editable from the admin dashboard; names of staff and
// parents are samples, and no contact details, affiliation or statistics are real.
export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Indapur%2C+Pune%2C+Maharashtra";

export const defaultData: SiteData = {
  settings: {
    name: "Jeevan Jyoti Gurukul School",
    tagline: "Learning with Joy, Growing with Values",
    logo: "",
    address: "Indapur, Pune, Maharashtra",
    phone: "",
    email: "",
    mapUrl: MAP_URL,
    whatsapp: "",
    whatsappMessage:
      "Hello Jeevan Jyoti Gurukul School, I would like to enquire about admission for my child. Please share the details.",
    instagram: "",
    facebook: "",
    youtube: "",
    footerAbout:
      "A primary learning community in Indapur, Pune, where children learn with joy and grow with values.",
    footerNote: "Demo website. Content shown is sample data and can be edited by the school.",
  },
  home: {
    welcomeTitle: "A warm, caring start to every child's school journey",
    welcomeText:
      "Jeevan Jyoti Gurukul School is a primary school in Indapur, Pune. We bring together joyful classrooms, attentive teachers and strong values so that every child feels safe, curious and confident. Our days mix reading, numbers and discovery with play, art and time outdoors.",
    welcomeImage: "/images/about-campus.jpg",
    welcomeImageAlt: "Children walking towards the school building in the morning",
    academicsIntro:
      "In the primary years children build the foundations for everything that follows. We keep lessons active, hands-on and connected to daily life.",
    facilitiesIntro:
      "Bright, well-kept spaces that invite children to read, explore, create and play. The spaces shown here are illustrative demo content.",
    holisticIntro:
      "Education here goes beyond textbooks. Children discover their strengths through art, sport, creativity, values and care for nature.",
    holisticImage: "/images/gallery-yoga.jpg",
    ctaTitle: "Admissions enquiries are welcome",
    ctaText:
      "We would be happy to tell you more about the school and guide you through the admission process.",
    showWelcome: true,
    showFounder: true,
    showAcademics: true,
    showFacilities: true,
    showHolistic: true,
    showNotices: true,
    showGallery: true,
    showTestimonials: true,
    showCta: true,
  },
  about: {
    intro:
      "Jeevan Jyoti Gurukul School is a primary school in Indapur, Pune, Maharashtra, founded by Mr. Nitin Bansude. The name reflects our purpose: to light the lamp of learning in every child's life, in the spirit of a gurukul where teachers know and guide each student closely.",
    image: "/images/about-assembly.jpg",
    imageAlt: "Students standing together at morning assembly",
    image2: "/images/about-teacher.jpg",
    image2Alt: "A teacher helping two students read a picture book",
    vision:
      "To nurture happy, confident and thoughtful children who love learning and carry good values through life.",
    mission:
      "To offer every child a safe, caring and stimulating primary education that builds strong foundations in language, numbers and character, in close partnership with parents.",
    philosophy:
      "Children learn best when they feel secure and are actively involved. We favour doing over memorising: stories, songs, projects, games and questions fill the day. Teachers watch each child's progress closely and adapt their support, so learning stays joyful and no child is left behind.",
  },
  founder: {
    name: "Mr. Nitin Bansude",
    role: "Founder",
    photo: "",
    shortMessage:
      "Every child carries a light within. Our work is to protect it, strengthen it and help it shine for others.",
    message:
      "Welcome to Jeevan Jyoti Gurukul School.\n\nWe started this school with a simple belief: the primary years shape a child for life. In these years children should feel loved, be encouraged to ask questions and learn the values that will guide them long after they leave our classrooms.\n\nOur teachers work closely with every family. Together we want each child to read with pleasure, think clearly, respect others and care for the world around them.\n\nI invite you to visit us, meet our teachers and see our children learning with joy.",
    note: "Sample message for the demo. To be replaced with the founder's own words.",
  },
  academics: {
    intro:
      "Our primary programme covers Class 1 to Class 5. Each class builds steadily on the last, with plenty of practice, revision and individual attention.",
    approachText:
      "Small steps, clear concepts and lots of encouragement. Teachers use stories, pictures, objects and conversation before moving to written work, and they check understanding often.",
    activityText:
      "Children count with beads, measure the playground, grow plants, act out stories and present what they have found. Activity-based learning turns ideas into experiences that children remember.",
    image: "/images/hero-learning.jpg",
    imageAlt: "Students working together on a hands-on learning activity",
    note: "Classes and subjects shown are demo content. Board and curriculum details will be added by the school.",
  },
  admissions: {
    intro:
      "We welcome families who would like to know the school better. Admissions are handled personally, and the school office will guide you at each step.",
    note: "Admission dates, age criteria and fees will be shared by the school office. Details on this page are demo content.",
    image: "/images/about-teacher.jpg",
    imageAlt: "A teacher guiding young students in the classroom",
  },
  heroSlides: [
    {
      id: "slide-1",
      image: "/images/hero-classroom.jpg",
      alt: "A bright classroom with students raising their hands and a teacher at the board",
      eyebrow: "Primary School · Indapur, Pune",
      heading: "Learning with Joy, Growing with Values.",
      text: "Welcome to Jeevan Jyoti Gurukul School, a primary learning community in Indapur, Pune.",
      cta1Label: "Explore Our School",
      cta1Link: "/about",
      cta2Label: "Admission Enquiry",
      cta2Link: "/admissions",
    },
    {
      id: "slide-2",
      image: "/images/hero-learning.jpg",
      alt: "Students learning together with blocks, books and a globe",
      eyebrow: "Activity-based learning",
      heading: "Curious Minds, Busy Hands.",
      text: "Lessons come alive through stories, projects and hands-on discovery in every class.",
      cta1Label: "See Academics",
      cta1Link: "/academics",
      cta2Label: "Admission Enquiry",
      cta2Link: "/admissions",
    },
    {
      id: "slide-3",
      image: "/images/hero-activities.jpg",
      alt: "Students running a relay race on the school playground",
      eyebrow: "Beyond the classroom",
      heading: "Play, Create and Celebrate Together.",
      text: "Sports, arts and school events help every child grow in confidence and friendship.",
      cta1Label: "Activities & Events",
      cta1Link: "/events",
      cta2Label: "View Gallery",
      cta2Link: "/gallery",
    },
  ],
  values: [
    { id: "val-1", title: "Respect", text: "For teachers, parents, classmates and every person we meet." },
    { id: "val-2", title: "Honesty", text: "Speaking the truth and doing the right thing, even when it is hard." },
    { id: "val-3", title: "Curiosity", text: "Asking questions, exploring and enjoying the search for answers." },
    { id: "val-4", title: "Kindness", text: "Helping others, sharing and caring for those around us." },
    { id: "val-5", title: "Discipline", text: "Good habits, punctuality and pride in work done well." },
    { id: "val-6", title: "Care for nature", text: "Keeping our surroundings clean and looking after plants and animals." },
  ],
  grades: [
    { id: "gr-1", name: "Class 1", ageGroup: "Around 6 years", description: "Settling into school, first reading and writing, number sense and learning through play." },
    { id: "gr-2", name: "Class 2", ageGroup: "Around 7 years", description: "Growing fluency in reading, simple sentences, addition and subtraction, and the world around us." },
    { id: "gr-3", name: "Class 3", ageGroup: "Around 8 years", description: "Independent reading, creative writing, multiplication and early environmental studies." },
    { id: "gr-4", name: "Class 4", ageGroup: "Around 9 years", description: "Stronger language skills, problem solving, simple experiments and project work." },
    { id: "gr-5", name: "Class 5", ageGroup: "Around 10 years", description: "Confident communication, deeper concepts and preparation for the next stage of school." },
  ],
  subjects: [
    { id: "sub-1", name: "Marathi", description: "Reading, writing and speaking with confidence in our home language." },
    { id: "sub-2", name: "English", description: "Phonics, vocabulary, stories and everyday conversation." },
    { id: "sub-3", name: "Hindi", description: "Listening, speaking and reading through songs and stories." },
    { id: "sub-4", name: "Mathematics", description: "Numbers, shapes and measurement taught with real objects and games." },
    { id: "sub-5", name: "Environmental Studies", description: "Family, community, plants, animals and the world we live in." },
    { id: "sub-6", name: "Art & Craft", description: "Drawing, painting and making things by hand." },
    { id: "sub-7", name: "Physical Education", description: "Games, exercise and yoga for healthy, active children." },
    { id: "sub-8", name: "Value Education", description: "Stories and discussions that build character and good habits." },
  ],
  approach: [
    { id: "ap-1", title: "Learning by doing", text: "Concepts are introduced through activities, objects and experiments before written practice." },
    { id: "ap-2", title: "Individual attention", text: "Teachers follow each child's progress and give extra support or challenge where needed." },
    { id: "ap-3", title: "Stories and conversation", text: "Language grows through storytelling, songs, role play and plenty of talking." },
    { id: "ap-4", title: "Gentle, regular assessment", text: "Short, friendly checks help teachers and parents see progress without pressure." },
  ],
  holistic: [
    { id: "ho-1", title: "Arts", text: "Drawing, painting, music and dance give children many ways to express themselves.", icon: "palette" },
    { id: "ho-2", title: "Sports", text: "Daily play, team games and yoga build fitness, balance and team spirit.", icon: "trophy" },
    { id: "ho-3", title: "Creativity", text: "Craft, storytelling and projects encourage original thinking.", icon: "sparkle" },
    { id: "ho-4", title: "Values", text: "Assembly, stories and daily routines teach respect, honesty and kindness.", icon: "heart" },
    { id: "ho-5", title: "Environmental awareness", text: "Tree planting, clean-up drives and nature walks build care for our planet.", icon: "leaf" },
  ],
  admissionSteps: [
    { id: "st-1", title: "Send an enquiry", text: "Fill in the enquiry form on this page or visit the school office." },
    { id: "st-2", title: "Visit the school", text: "Meet the teachers, see the classrooms and ask your questions." },
    { id: "st-3", title: "Submit the form and documents", text: "Complete the admission form and hand in the required documents." },
    { id: "st-4", title: "Friendly interaction", text: "A short, informal meeting with the child and parents." },
    { id: "st-5", title: "Confirmation", text: "The school office confirms the admission and shares the next steps." },
  ],
  documents: [
    { id: "doc-1", title: "Child's birth certificate" },
    { id: "doc-2", title: "Aadhaar card of the child (if available)" },
    { id: "doc-3", title: "Aadhaar cards of parents or guardian" },
    { id: "doc-4", title: "Recent passport-size photographs of the child" },
    { id: "doc-5", title: "Address proof" },
    { id: "doc-6", title: "Previous school records or leaving certificate (if applicable)" },
  ],
  faqs: [
    { id: "faq-1", question: "Which classes does the school offer?", answer: "The school is a primary school. This demo shows Class 1 to Class 5; the school will confirm the exact classes offered." },
    { id: "faq-2", question: "When do admissions open?", answer: "Admission dates will be announced by the school office. You can send an enquiry at any time and we will get back to you." },
    { id: "faq-3", question: "Can we visit the school before applying?", answer: "Yes. Parents are welcome to visit, meet the teachers and see the classrooms. Please send an enquiry to arrange a convenient time." },
    { id: "faq-4", question: "What is the medium of instruction?", answer: "This information will be added by the school. Please contact the school office for details." },
    { id: "faq-5", question: "How do I know my enquiry was received?", answer: "On this demo website, enquiries are saved only in the browser where they are submitted. The live website will connect them to the school office." },
  ],
  facilities: [
    { id: "fac-1", title: "Bright classrooms", text: "Airy, well-lit rooms with child-sized furniture, display boards for student work and space to move and learn together.", image: "/images/facility-classroom.jpg", alt: "A tidy, sunlit classroom with small desks and student artwork on the walls" },
    { id: "fac-2", title: "Library corner", text: "A cosy reading space with picture books and storybooks in Marathi, Hindi and English that makes reading a daily pleasure.", image: "/images/facility-library.jpg", alt: "Children reading together on cushions in a colourful school library" },
    { id: "fac-3", title: "Activity room", text: "A creative space for art, craft, music and hands-on projects where children can experiment freely.", image: "/images/facility-activity-room.jpg", alt: "Children painting at tables in an art and activity room" },
    { id: "fac-4", title: "Play area", text: "A safe outdoor area for free play, games and physical activity under the shade of trees.", image: "/images/facility-playground.jpg", alt: "Children playing on a slide and swings in a shaded play area" },
  ],
  faculty: [
    { id: "t-1", name: "Sample Teacher One", role: "Class Teacher, Class 1", bio: "Loves storytelling and helping young children settle happily into school.", photo: "" },
    { id: "t-2", name: "Sample Teacher Two", role: "Class Teacher, Class 2", bio: "Makes mathematics fun with games, beads and everyday examples.", photo: "" },
    { id: "t-3", name: "Sample Teacher Three", role: "Language Teacher", bio: "Builds confident readers and speakers in Marathi and English.", photo: "" },
    { id: "t-4", name: "Sample Teacher Four", role: "Environmental Studies Teacher", bio: "Takes learning outdoors with nature walks and simple experiments.", photo: "" },
    { id: "t-5", name: "Sample Teacher Five", role: "Art & Craft Teacher", bio: "Encourages every child to create, colour and imagine.", photo: "" },
    { id: "t-6", name: "Sample Teacher Six", role: "Sports & Yoga Teacher", bio: "Keeps children active, healthy and smiling through play.", photo: "" },
  ],
  events: [
    { id: "ev-1", title: "Republic Day Celebration", date: "2027-01-26", category: "Celebration", location: "School courtyard", summary: "Flag hoisting, patriotic songs and performances by every class.", details: "The morning begins with flag hoisting, followed by patriotic songs, short speeches by students and class performances. Parents are warmly invited to join.", image: "/images/gallery-flag-day.jpg" },
    { id: "ev-2", title: "Annual Sports Day", date: "2027-02-06", category: "Sports", location: "School playground", summary: "Races, team games and fun events for children and parents.", details: "A day of running races, relay events, team games and fun activities for all classes. Every participant is cheered and celebrated.", image: "/images/gallery-sports-day.jpg" },
    { id: "ev-3", title: "Science and Craft Exhibition", date: "2027-02-27", category: "Academic", location: "Activity room", summary: "Students present simple experiments, models and craft work.", details: "Children from every class display working models, simple experiments and handmade craft, and explain their ideas to visiting parents.", image: "/images/gallery-science.jpg" },
    { id: "ev-4", title: "Reading Week", date: "2027-03-15", category: "Academic", location: "Library corner", summary: "A week of storytelling sessions, read-aloud time and book sharing.", details: "Each day features storytelling, read-aloud sessions and book sharing between classes, ending with a favourite-character dress-up day.", image: "/images/gallery-reading.jpg" },
    { id: "ev-5", title: "Annual Day Cultural Programme", date: "2026-12-12", category: "Cultural", location: "School stage", summary: "Dance, drama and music performances by our students.", details: "Students presented folk dances, short plays and songs before an audience of parents and guests.", image: "/images/gallery-cultural.jpg" },
    { id: "ev-6", title: "Tree Plantation Drive", date: "2026-11-20", category: "Environment", location: "School grounds", summary: "Each class planted and adopted saplings on the school grounds.", details: "Children planted saplings with their teachers and took on the responsibility of watering and caring for them through the year.", image: "/images/gallery-tree-planting.jpg" },
    { id: "ev-7", title: "Yoga and Wellness Morning", date: "2026-10-09", category: "Sports", location: "School courtyard", summary: "A calm morning of simple yoga, breathing and stretching for all classes.", details: "Students practised simple asanas and breathing exercises together, learning how movement and calm help body and mind.", image: "/images/gallery-yoga.jpg" },
  ],
  notices: [
    { id: "no-1", title: "Admission enquiries open for the new academic year", date: "2026-12-20", category: "Admissions", body: "Parents interested in admission for the coming academic year may submit an enquiry through the website or visit the school office. Further details will be shared by the school." },
    { id: "no-2", title: "Winter timing for the school day", date: "2026-12-15", category: "General", body: "Sample notice: school timings are adjusted slightly during the winter weeks. Class teachers will share the exact timings with parents." },
    { id: "no-3", title: "Parent-teacher meeting", date: "2027-01-09", category: "Meeting", body: "Sample notice: parents are requested to meet the class teachers to discuss their child's progress. Timings for each class will be shared separately." },
    { id: "no-4", title: "Republic Day celebration on 26 January", date: "2027-01-18", category: "Event", body: "Students should arrive in full uniform. The programme includes flag hoisting and class performances. Parents are welcome." },
    { id: "no-5", title: "Sports Day practice schedule", date: "2027-01-22", category: "Sports", body: "Sample notice: practice sessions for Sports Day will be held during the games period. Children should wear sports shoes on practice days." },
  ],
  galleryCategories: [
    { id: "gc-1", name: "Classroom" },
    { id: "gc-2", name: "Sports" },
    { id: "gc-3", name: "Arts & Culture" },
    { id: "gc-4", name: "Events" },
    { id: "gc-5", name: "Environment" },
  ],
  gallery: [
    { id: "g-1", image: "/images/gallery-reading.jpg", caption: "Story time in the reading corner", alt: "Children listening to a story in the reading corner", category: "Classroom" },
    { id: "g-2", image: "/images/gallery-sports-day.jpg", caption: "Cheering at Sports Day", alt: "Children taking part in a sack race on Sports Day", category: "Sports" },
    { id: "g-3", image: "/images/gallery-art.jpg", caption: "Colours and creativity in art class", alt: "Children showing their colourful paintings", category: "Arts & Culture" },
    { id: "g-4", image: "/images/gallery-science.jpg", caption: "Little scientists at work", alt: "Children observing a simple science experiment", category: "Classroom" },
    { id: "g-5", image: "/images/gallery-cultural.jpg", caption: "Annual Day cultural programme", alt: "Children in traditional dress performing a dance on stage", category: "Arts & Culture" },
    { id: "g-6", image: "/images/gallery-tree-planting.jpg", caption: "Planting saplings together", alt: "Children planting a sapling in the school garden", category: "Environment" },
    { id: "g-7", image: "/images/gallery-yoga.jpg", caption: "Morning yoga in the courtyard", alt: "Children practising yoga on mats outdoors", category: "Sports" },
    { id: "g-8", image: "/images/gallery-flag-day.jpg", caption: "Celebrating a national day", alt: "Children holding small Indian flags at a school celebration", category: "Events" },
  ],
  testimonials: [
    { id: "ts-1", name: "Sample Parent", relation: "Parent of a Class 2 student", quote: "My daughter looks forward to school every morning. The teachers know her well and keep us informed about her progress." },
    { id: "ts-2", name: "Sample Parent", relation: "Parent of a Class 4 student", quote: "We have seen a real change in our son's confidence and reading. The school gives equal importance to studies and values." },
    { id: "ts-3", name: "Sample Parent", relation: "Parent of a Class 1 student", quote: "The caring atmosphere made the first year of school easy for our child. We are very happy with the activities and attention." },
  ],
  enquiries: [
    { id: "enq-1", name: "Sample Enquiry", phone: "0000000000", email: "", type: "Admission", grade: "Class 1", message: "Sample record: I would like to know about the admission process for Class 1.", status: "New", date: "2026-12-22" },
    { id: "enq-2", name: "Sample Enquiry", phone: "0000000000", email: "", type: "General", grade: "", message: "Sample record: please share the school timings.", status: "Contacted", date: "2026-12-18" },
  ],
};
