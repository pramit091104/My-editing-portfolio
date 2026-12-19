// ─── Owner / Contact ────────────────────────────────────────────────────────
export const OWNER = {
  name: "editverse",
  email: String.fromCharCode(112, 114, 97, 109, 105, 116, 46, 48, 57, 48, 52, 64, 103, 109, 97, 105, 108, 46, 99, 111, 109),
  location: "Pune, Maharashtra, India",
  instagram: {
    handle: "@editverse_x",
    url: "https://instagram.com/_editverse_x",
  },
  whatsapp: {
    number: "+91 7041887184",
    url: "https://wa.me/917041887184?text=Hi%2C%20I%20want%20to%20discuss%20a%20video%20editing%20project",
  },
};

// WhatsApp link that names the video the visitor was looking at.
export const whatsappVideoLink = (title) =>
  `${OWNER.whatsapp.url.split("?")[0]}?text=${encodeURIComponent(
    `Hi, I saw "${title}" in your portfolio and want something similar.`
  )}`;

// ─── Site-wide ───────────────────────────────────────────────────────────────
export const SITE = {
  brandName: "editverse",
  copyright: "Creative Video Portfolio",
  copyrightTagline: "Crafted with passion for visual storytelling",
};

// ─── Navigation ──────────────────────────────────────────────────────────────
export const NAV_ITEMS = [
  { id: "home", label: "Home", path: "/" },
  { id: "portfolio", label: "Portfolio", path: "/portfolio" },
  { id: "contact", label: "Contact", path: "/#contact" },
];

// ─── Hero Section ────────────────────────────────────────────────────────────
export const HERO = {
  tagline: "Scroll-stopping reels & cinematic edits that drive retention",
  ctaPrimary: "View My Work",
  ctaSecondary: "Start a Project",
};

// ─── Showreel (Index page) ───────────────────────────────────────────────────
export const SHOWREEL = {
  vimeoId: "1158649716",
  get embedUrl() {
    return `https://player.vimeo.com/video/${this.vimeoId}`;
  },
  heading: "Latest",
  headingAccent: "Showreel",
  subtitle: "Discover my most recent creative work and visual storytelling",
};

// ─── About Section ───────────────────────────────────────────────────────────
export const ABOUT = {
  heading: "About",
  headingAccent: "Me",
  subtitle: "Passionate visual storyteller crafting compelling narratives through the lens",
  journeyTitle: "My Journey",
  journeyParagraphs: [
    {
      plain: "With over ",
      accent1: "2.5+ years",
      mid1: " of experience in visual storytelling, I've mastered the art of transforming ideas into ",
      accent2: "compelling visual narratives",
      end: ".",
    },
    {
      plain: "Specializing in ",
      accent1: "creative editing techniques",
      mid1: " and ",
      accent2: "cinematic storytelling",
      end: ", I bring unique perspectives to every project.",
    },
  ],
  softwareTitle: "Tools & Software",
  ctaTitle: "Ready to Create Something Amazing?",
  ctaSubtitle: "Let's collaborate and bring your vision to life.",
  ctaButton: "Let's Connect",
};

// ─── Stats (replaces old skill bars) ─────────────────────────────────────────
export const STATS_SECTION = {
  heading: "The Numbers",
  headingAccent: "Speak",
};

export const STATS = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 7, suffix: "", label: "Brands Served" },
  { value: 2.5, suffix: "+", label: "Years Experience" },
  { value: 2, suffix: "M+", label: "Total Views" },
];

export const SOFTWARE = [
  { name: "After Effects", icon: "Ae", color: "bg-indigo-600" },
  { name: "Premiere Pro", icon: "Pr", color: "bg-violet-600" },
  { name: "CapCut", icon: "Cc", color: "bg-zinc-700" },
];

// ─── Brands Section ──────────────────────────────────────────────────────────
export const BRANDS_SECTION = {
  heading: "Trusted by",
  headingAccent: "Amazing Brands",
  subtitle: "Collaborating with innovative brands to create compelling visual stories",
  ctaTitle: "Ready to Join These",
  ctaTitleAccent: "Success Stories?",
  ctaSubtitle: "Let's create compelling visual content for your brand.",
  ctaButton: "Start Your Project",
};

export const BRANDS = [
  { name: "Bartisans", img: "/brands/bartisans.jpg", url: "https://www.instagram.com/bartisans.in/", category: "Hospitality" },
  { name: "eatmurukku", img: "/brands/murukku.jpg", url: "https://www.instagram.com/eatmurukku/", category: "Hospitality" },
  { name: "Kytchens", img: "/brands/kytchens.jpg", url: "https://www.instagram.com/kytchens/", category: "Hospitality" },
  { name: "Eagle Boys", img: "/brands/eagleboys.jpg", url: "https://www.instagram.com/eagleboys_pizzeria.loni/", category: "Food & Beverage" },
  { name: "The Fitness Empire", img: "/brands/fitnessempire.jpg", url: "https://www.instagram.com/fitness_empire_loni_kalbhor/", category: "Health & Fitness" },
  { name: "The Soulvard", img: "/brands/thesoulvard.jpg", url: "https://www.instagram.com/thesoulvard/", category: "Lifestyle" },
  { name: "Meditourz", img: "/brands/meditourz.jpg", url: "https://www.instagram.com/meditourz/", category: "Healthcare" },
];

// ─── Portfolio Page ───────────────────────────────────────────────────────────
export const PORTFOLIO = {
  heading: "My",
  headingAccent: "Portfolio",
  subtitle: "Reels and ads I've edited for brands, creators and real estate.",
  featuredLabel: "Featured",
  longForm: {
    heading: "Long-form",
    subtitle: "Event films and promos.",
  },
  details: {
    about: "About",
    goal: "Goal",
    role: "What I did",
    result: "Result",
    cta: "Want something like this?",
  },
  cta: {
    heading: "Have a video in mind?",
    button: "Start Your Project",
  },
};

// ─── Videos ───────────────────────────────────────────────────────────────────
// Every video may have: title, client, services (list), goal, role, result, summary.
// Anything left out is simply not shown.
export const YOUTUBE_VIDEOS = [
  { id: "xjb1SzUb4rU", youtubeId: "xjb1SzUb4rU", title: "Sports Promo", category: "Sports" },
  { id: "nWuKVOo50aY", youtubeId: "nWuKVOo50aY", title: "College Team Reveal", category: "College" },
  { id: "64M463Dn14Q", youtubeId: "64M463Dn14Q", title: "Vishwanath Sports Meet", category: "After movie" },
  { id: "cgquyjJJ6MA", youtubeId: "cgquyjJJ6MA", title: "College Farewell", category: "After movie" },
];

// Live reels come from the Google Sheet (see src/hooks/useReels.js). This list is the
// fallback used when VITE_REELS_SHEET_CSV_URL is unset or the sheet fails to load.
export const REELS = [
  { id: "c2", category: "Lifestyle", vimeoId: "1107158436", title: "Streetwear brand promo", client: "The Soulvard", services: ["Speed ramps", "Color grade"], role: "Filmed handheld on an iPhone and edited in Premiere Pro." },
  { id: "c3", category: "Lifestyle", vimeoId: "1179918912", title: "Trend-led brand reel", client: "Murukku", services: ["Pacing", "Sound design", "Color grade"], goal: "Boost page engagement.", role: "Full post-production: framing, pacing, color grading, sound effects and audio clean-up." },
  { id: "e2", category: "Lifestyle", vimeoId: "1179919960", title: "Lifestyle Event" },
  { id: "o1", category: "Fitness", vimeoId: "1106914506", title: "Fitness Edit" },
  { id: "o2", category: "Fitness", vimeoId: "1136422943", title: "Fitness Reel" },
  { id: "i2", category: "Micro-Learning", vimeoId: "1179917602", title: "Info Reel" },
  { id: "i3", category: "Micro-Learning", vimeoId: "1199116542", title: "Explainer concept reel", client: "D2CX (trial)", services: ["Visual storytelling"], goal: "Make a short lesson engaging and easy to follow." },
  { id: "o4", category: "UGC Ads", vimeoId: "1204760033", title: "Skincare UGC Promo" },
  { id: "o5", category: "UGC Ads", vimeoId: "1204760032", title: "Fashion Outfit UGC Promo" },
  { id: "o3", category: "Real Estate", vimeoId: "1137229787", title: "Luxury home tour", client: "US real estate client", services: ["Speed ramps", "3D text", "Color grade"], goal: "A high-end property edit.", role: "Stabilized handheld footage, corrected framing, added speed ramps and 3D text, and graded the color. Delivered within 2 days." },
  { id: "re2", category: "Real Estate", vimeoId: "1211129693", title: "Dubai property reel", client: "Dubai real estate client", services: ["Captions", "AI transitions", "Color grade"], role: "Dynamic captions, speed ramps, cinematic color grade, and AI-assisted transitions and clips." },
  { id: "re3", category: "Real Estate", vimeoId: "1207097087", title: "Neighbourhood home showcase", client: "Canada real estate client", services: ["3D motion graphics", "AI visuals", "Captions"], role: "Animated captions, 3D motion graphics, AI visual clips and AI transitions." },
  { id: "e1", category: "Concert", vimeoId: "1129288199", title: "College festival highlights", client: "College event", services: ["Event coverage", "Pacing"], role: "Filmed on an iPhone and edited in Premiere Pro." },
];

// ─── 404 Page ────────────────────────────────────────────────────────────────
export const NOT_FOUND = {
  heading: "404",
  message: "Oops! Page not found",
  backLabel: "Return to Home",
  backPath: "/",
};

// ─── Testimonials ────────────────────────────────────────────────────────────
export const TESTIMONIALS_SECTION = {
  heading: "What Clients",
  headingAccent: "Say",
  subtitle: "Trusted by brands to deliver scroll-stopping content",
};

export const TESTIMONIALS = [
  {
    quote: "editverse transformed our brand's social presence with stunning reels that consistently drive engagement and new customers.",
    name: "Restaurant Owner",
    company: "Bartisans",
    category: "Hospitality",
  },
  {
    quote: "Professional, creative, and always on time. The video quality exceeded our expectations and boosted our social media reach significantly.",
    name: "Fitness Trainer",
    company: "The Fitness Empire",
    category: "Health & Fitness",
  },
  {
    quote: "The cinematic edits and storytelling approach made our brand stand out. Highly recommend for anyone looking for premium video content.",
    name: "Brand Manager",
    company: "The Soulvard",
    category: "Lifestyle",
  },
  {
    quote: "From concept to delivery, the entire process was smooth. The final product was exactly what we envisioned, but better.",
    name: "Marketing Head",
    company: "Meditourz",
    category: "Healthcare",
  },
];

// ─── Process / How I Work ───────────────────────────────────────────────────
export const PROCESS = {
  heading: "How I",
  headingAccent: "Work",
  subtitle: "A streamlined process from concept to delivery",
  steps: [
    { number: "01", title: "Briefing", description: "We discuss your vision, goals, and target audience", icon: "MessageSquare" },
    { number: "02", title: "Editing", description: "I craft the edit with creative precision and storytelling", icon: "Film" },
    { number: "03", title: "Review", description: "You review the draft and share feedback for revisions", icon: "Eye" },
    { number: "04", title: "Delivery", description: "Final polished files delivered, ready to publish", icon: "Rocket" },
  ],
};

// ─── Footer ───────────────────────────────────────────────────────────────────
export const FOOTER = {
  exploreTitle: "Explore",
  connectTitle: "Let's Connect",
  indexTitle: "Let's Create Together",
  indexSubtitle: "Ready to bring your vision to life?",
};
