// ---------------------------------------------------------
// All homepage content lives here. Edit copy, links and images
// in this one file. No other file needs to change.
// Wrap a keyword in **double stars** to bold it.
// ---------------------------------------------------------

const IMG = "https://boakmlfhupijlyzmxyxr.supabase.co/storage/v1/object/public/portfolio-images/d78d64b9-d7f6-4e74-a2a1-177f6f3e75af/";
// Case studies live on case.html (images exported from Figma, see js/case-images.js).
const CASE = "case.html?p=";

export const profile = {
  name: "Ria Rastogi",
  firstName: "Ria",
  role: "UX / Product Designer",
  email: "rastogiria7@gmail.com",
  phone: "+91 90263 73449",
  // Drop your PDF at this path (same folder as index.html), or paste a Google Drive link here.
  resume: "resume.pdf",
  linkedin: "https://www.linkedin.com/in/ria-rastogi-365227311/",
  photo: IMG + "8870bb4b-4e02-431b-8dc5-eadac2c6861c.png",
  photoAlt: "Ria Rastogi smiling, wearing a dark blazer",
  // Badge photo for each process mode (they crossfade). Swap in three real photos:
  //   thinking  → e.g. hand on chin, looking up or away
  //   sketching → e.g. pen in hand, looking down at a notebook
  //   insights  → e.g. a big smile / "aha" moment, looking at the camera
  // Put them in assets/ (e.g. "assets/ria-thinking.jpg") and paste the paths here.
  modePhotos: {
    thinking: IMG + "8870bb4b-4e02-431b-8dc5-eadac2c6861c.png",
    sketching: IMG + "8870bb4b-4e02-431b-8dc5-eadac2c6861c.png",
    insights: IMG + "8870bb4b-4e02-431b-8dc5-eadac2c6861c.png",
  },
};

// Hero: 2–3 lines max. The `words` cycle with an animation after `lead`.
export const hero = {
  greeting: "Hi, I'm Ria Rastogi 👋",
  lead: "I make complex products feel",
  words: ["simple.", "intuitive.", "scalable."],
  // Shortened from your Interfue hero copy.
  // ==word== = highlighter mark (colours cycle lime → sky → peach → lilac)
  sub: "A UX/UI designer with a **Master's in Experience Design from NIFT**, building **research-backed experiences** across **SaaS, healthcare and e-commerce** that **actually work for users**.",
  ctaPrimary: { label: "See my work", href: "#work" },
  ctaSecondary: { label: "Say hello", href: "#contact" },
};

export const skills = [
  "Product design", "UX research", "UI design", "Interaction design",
  "Prototyping", "Usability testing", "Figma", "Design systems",
  "Vibe coding", "Claude Design", "Illustrator", "InDesign",
];

// Featured = stacked "exhibit" cards. Keep sub to ~20 words.
// tags = main tags from Interfue (2–4). A "Live Project" tag always goes second.
export const featured = [
  {
    id: "groww",
    no: "01",
    client: "Groww",
    title: "Turning IPO hype into informed decisions",
    sub: "Surfaced the **risks buried in a 400-page DRHP** right on Groww's IPO screens, **where the decision actually happens**.",
    tags: ["Fintech", "UX Case Study", "Product Design"],
    image: "assets/photos/groww-thumb.jpg",
    href: CASE + "groww",
  },
  {
    id: "janitri",
    no: "02",
    client: "Janitri",
    title: "Turning Paper Slips into Live Care in India's Maternity Wards",
    sub: "A pregnancy-care app for **nurses & doctors**. Routine checks got **25–30% faster** and no warning sign gets lost on paper.",
    tags: ["HealthTech", "Live Project", "UX Research"],
    image: "assets/photos/janitri-thumb.jpg",
    href: CASE + "janitri",
  },
  {
    id: "untrail",
    no: "03",
    client: "untrail",
    title: "Making nearby weekend getaways easy to find and decide on, all in one place",
    sub: "Pulled scattered **reels, reviews & group chats** into one planner so young travellers **pick a trip with confidence**.",
    tags: ["Trip Planner", "UX Case Study", "UX Research"],
    image: "assets/photos/untrail-thumb.jpg",
    href: CASE + "untrail",
  },
  {
    id: "petty",
    no: "04",
    client: "Dzylo",
    title: "Turning petty cash chaos into a clear money trail",
    sub: "Every rupee **given, spent & approved**, traced to a person, a project and a decision.",
    tags: ["B2B SaaS", "Live Project", "Dashboard"],
    image: "assets/photos/petty-thumb.jpg",
    href: CASE + "petty",
  },
];

// Prototypes I've built (vibe-coded). Shown as a deck of cards like
// "Always learning"; clicking a card opens the live prototype in a new tab.
// thumb: swap the Fixride .svg thumbnails for real screenshots any time.
export const builds = [
  {
    id: "untrail-live",
    title: "untrail, the live prototype",
    label: "Vibe-coded",
    sub: "Designed it, then **built it with AI** into a weekend planner you can click through, where you can **ask AI to change your plan**.",
    // screens from the live prototype (welcome · AI-edited plan · home)
    thumb: "assets/photos/untrail-prototype.jpg",
    tint: "mint",
    tags: ["Vibe Coding", "Live Prototype", "Travel"],
    url: "https://riarastogi0211-cell.github.io/Untrail-Final/",
    caseStudy: CASE + "untrail",
  },
  {
    id: "fixride-rider",
    title: "Fixride, rider booking flow",
    label: "Vibe-coded",
    sub: "Book a **fixed-fare airport ride before you land**: one price, one numbered pickup bay.",
    thumb: "assets/builds/fixride-rider.svg",
    tint: "lilac",
    url: "https://jeelsolanki1503-hash.github.io/Public-hubs-Riders-/#/rider/splash",
  },
  {
    id: "fixride-driver",
    title: "Fixride, driver flow",
    label: "Vibe-coded",
    sub: "**Driver sign-up, onboarding** and the **first trip**, built flow by flow from Figma.",
    thumb: "assets/builds/fixride-driver.svg",
    tint: "butter",
    url: "https://jeelsolanki1503-hash.github.io/Public-Hubs/",
  },
];

// Journey: one punchy line visible, details on demand.
export const journey = [
  {
    id: "dzylo",
    role: "UX Designer",
    company: "Dzylo",
    type: "Full-time",
    dates: "Jul 2025 – Sep 2026",
    logo: IMG + "ed186e47-190d-40aa-bfe7-6779ab479475.jpg",
    line: "Designed attendance, timesheets & payroll for **10+ client companies**, replacing paper registers and Excel.",
    details: [
      "Live attendance tracker: **present, absent, late**, plus under- and overtime, for managers and employees.",
      "Timesheet + payroll **built from scratch** for site workers' hours, leaves and wages.",
      "Expense-claims redesign for **3 user roles** → faster approvals, fewer support queries.",
      "Designed the full website for the parent company, **Umbrette Interiors**.",
    ],
  },
  {
    id: "janitri",
    role: "UX Designer Intern",
    company: "Janitri Innovations",
    type: "Internship",
    dates: "Jan 2025 – May 2025",
    logo: IMG + "e0c12550-da02-4407-80f0-ec6fbfbda95b.jpg",
    line: "From hospital wards to a nurse app that made routine checks **25–30% faster**.",
    details: [
      "Field visits to **government & private hospitals**, where paper slowed down up to **80% of daily work**.",
      "Interviews and surveys with **doctors and nurses** to find where mothers' data got lost.",
      "Validated the redesign through **usability testing**.",
    ],
  },
  {
    id: "sparkliv",
    role: "Product Designer Intern",
    company: "SparkLiv Innovations",
    type: "Internship",
    dates: "Aug 2024 – Oct 2024",
    logo: IMG + "4a4ca582-f066-4cb8-af06-df4adcc6de1a.jpg",
    line: "Designed and built an upcycled-products store with **~40% more engagement**.",
    details: [
      "Market research on **upcycling trends**, buyer needs and international shipping rules.",
      "Designed **and built** the e-commerce site end to end.",
    ],
  },
];

// Always learning: course cards (icon, organiser, date, title, outcome, skills).
// icon: one of layers / layout / bot (see js/icons.js). skills: 2–3 short chips, edit freely.
export const learning = [
  {
    title: "Product Design Launchpad",
    org: "Mastry",
    date: "Jul – Nov 2026",
    icon: "layers",
    note: "Solved **8 real business cases** for Groww, Urban Company, YouTube, OLX, Apollo 24|7 & Booking.com.",
    skills: ["Product thinking", "Case solving", "UX strategy"],
  },
  {
    title: "UI Design Challenge",
    org: "Mastry",
    date: "Oct 2026",
    icon: "layout",
    note: "A **3-month** hands-on UI design programme.",
    skills: ["Visual design", "Typography", "Layout"],
  },
  {
    title: "Agentic AI for Marketing & Content",
    org: "Upskills.Club",
    date: "Nov 2026",
    icon: "bot",
    note: "A short course on **agentic AI** for marketing & content.",
    skills: ["AI agents", "Prompting", "Workflows"],
  },
];

export const about = {
  heading: "About me",
  // The hook: one line a recruiter reads first, set large.
  lead: "I'm usually the one asking “but why?” one more time than everyone else.",
  paras: [
    "That **curiosity** led me to UX, the first field that needed both sides of me: **the creative one, and the one that loves logic and a good plan**. Since my **Master's in Experience Design at NIFT**, I've designed for **healthcare, SaaS and e-commerce**, from maternity wards to interior fit-out sites.",
    "I start before the screen, **talking to users** until the real problem is clear. And when I take something on, **I see it through**.",
  ],
};

// Off-screen: your real photos as tilted polaroids + hobby chips.
export const offScreen = {
  heading: "When I'm not in Figma",
  photos: [
    { src: IMG + "1b74114e-40b5-4c4e-899f-c449dc9f351a.jpg", caption: "Me, sketching on the go", alt: "Black and white photo of Ria sketching on a tablet in a busy crowd", tint: "lilac" },
    { src: IMG + "7d0cd806-42ac-4def-975d-6bfe5289f1f6.jpeg", caption: "Mandalas, painted by me", alt: "Two colourful hand-painted mandala artworks", tint: "butter" },
    { src: "assets/photos/painting-flower-pickers.jpg", caption: "Flower pickers, painted by me", alt: "Ria's painting of two women in white saris gathering flowers under a tree", tint: "mint" },
    { src: IMG + "3d38f813-4e52-4c90-96a5-8f6d3fdae1aa.jpg", caption: "Chasing the Himalayas", alt: "Snow-capped Himalayan peaks above a hazy valley", tint: "mint" },
    { src: "assets/photos/painting-sky-through-trees.jpg", caption: "Sky through the trees, painted by me", alt: "Ria's painting of a blue sky with clouds framed by tree branches", tint: "lilac" },
    { src: IMG + "fbda5b35-3e0d-4edf-ab3c-ff5d4cf9ae11.jpeg", caption: "Me, taking a photo", alt: "Ria at a café, holding up her phone to take a photo", tint: "butter" },
    // tall photo: `focus` keeps Ria (upper part of the shot) in the square crop
    { src: "assets/photos/fitness-gym.jpg", caption: "Me, at the gym", alt: "Ria working out at the gym behind a rack of dumbbells", tint: "peach", focus: "top" },
  ],
  hobbies: [
    { icon: "pan", label: "Cooking" },
    { icon: "book", label: "Reading" },
    { icon: "camera", label: "Photography" },
    { icon: "brush", label: "Sketching & painting" },
    { icon: "plane", label: "Travel" },
    { icon: "dumbbell", label: "Fitness" },
  ],
};

export const contact = {
  eyebrow: "Got a problem worth solving?",
  heading: "Let's make something people love using.",
  sub: "",
};

export const nav = [
  { id: "home", label: "Home", icon: "home" },
  { id: "work", label: "Work", icon: "grid" },
  { id: "about", label: "About", icon: "smile" },
  { id: "journey", label: "Journey", icon: "route" },
  { id: "contact", label: "Contact", icon: "mail" },
];
