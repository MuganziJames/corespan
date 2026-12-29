export type BlogCategory = "Compliance" | "Feature" | "General" | "Procurement";

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  image: string;
  imageAlt: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
  keyTakeaways: string[];
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
}

export const COMPANY_PROCESS = [
  {
    label: "STRATEGY",
    description:
      "Our process begins with strategy. We take a holistic approach and focus on the big picture—user workflows, system architecture, and business outcomes—before we write any line of code or sketch.",
  },
  {
    label: "DESIGN",
    description:
      "We then proceed to the creative process. We are big on user-centered design. Every flow and interface is crafted deliberately around clarity, speed, and distinctive brand character.",
  },
  {
    label: "CODE",
    description:
      "Poetry is code. We are agile on our feet and disciplined in our engineering. We write lean, maintainable, production-grade Next.js, FastAPI, and React Native systems built to scale.",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "ngo-website-cybersecurity-hardening",
    title: "How NGOs Can Harden Their Websites Against Modern Cyber Threats",
    category: "Compliance",
    image: "/images/blog_ngo_security.jpg",
    imageAlt: "NGO website cybersecurity illustration",
    date: "November 18, 2026",
    readTime: "6 min read",
    author: "James Muganzi",
    authorRole: "Founder & Lead Systems Architect",
    excerpt:
      "Public-interest organizations and growing enterprises face automated scraping and credential attacks daily. Here is our practical hardening blueprint.",
    sections: [
      {
        heading: "Why Organizational Web Portals Are High-Value Targets",
        body: "Organizations handle sensitive stakeholder records, partner portals, and payment flows—yet frequently inherit brittle CMS plugins or shared hosting setups. Automated scanners continuously probe for unpatched endpoints and weak authentication.",
      },
      {
        heading: "Static-First Frontends and Strict API Boundaries",
        body: "Decoupling your public web experience using Next.js while isolating backend APIs behind strict rate limiting, Content Security Policies, and MFA cuts common intrusion vectors dramatically.",
      },
    ],
    keyTakeaways: [
      "Enforce MFA across every CMS, repository, and cloud hosting account",
      "Place a CDN-level Web Application Firewall in front of login and payment routes",
      "Isolate public web traffic from internal operational databases",
    ],
  },
  {
    slug: "custom-architecture-vs-prebuilt-themes",
    title:
      "Custom Web Architecture vs. Pre-Built Themes for East African Enterprises",
    category: "Feature",
    image: "/images/blog_wordpress_custom.jpg",
    imageAlt: "Custom web architecture layout blocks illustration",
    date: "November 4, 2026",
    readTime: "5 min read",
    author: "Jude Fabiano",
    authorRole: "Senior Frontend & Mobile Engineer",
    excerpt:
      "Pre-built themes appear inexpensive on day one, but script bloat and rigid templates quickly bottleneck mobile conversion rates.",
    sections: [
      {
        heading: "The Performance Tax of Multipurpose Templates",
        body: "Generic templates ship megabytes of unused scripts and stylesheets. On real-world mobile networks, that overhead turns into multi-second delays and lost leads.",
      },
      {
        heading: "Component-Driven Design Systems Scale Cleanly",
        body: "A custom Next.js and Tailwind component system tailored to your exact content model keeps Core Web Vitals fast while letting teams launch new pages effortlessly.",
      },
    ],
    keyTakeaways: [
      "Custom component systems cut page weight by 60–75% compared to off-the-shelf themes",
      "Clean semantic markup directly improves search visibility and mobile conversion",
      "Structured design tokens keep every future page visually cohesive",
    ],
  },
  {
    slug: "designing-multilingual-donor-portals",
    title: "Designing Multilingual Digital Portals That Serve Regional Communities",
    category: "General",
    image: "/images/blog_multilingual.jpg",
    imageAlt: "Multilingual portal interface illustration",
    date: "October 22, 2026",
    readTime: "7 min read",
    author: "Muchimuti Hope",
    authorRole: "AI & Workflow Automation Engineer",
    excerpt:
      "Serving English, Swahili, and French audiences in one coherent product requires thoughtful layout elasticity, clear locale routing, and inclusive UX.",
    sections: [
      {
        heading: "Localization Goes Beyond Word-for-Word Translation",
        body: "Interfaces must accommodate 25–30% text expansion across languages, localized currency and date conventions, and clear plain-language microcopy.",
      },
      {
        heading: "Predictable Locale Switching and Search Indexing",
        body: "Preserve user context when switching languages and pair clean locale URLs with hreflang metadata so regional users land on the right version immediately.",
      },
    ],
    keyTakeaways: [
      "Build flexible button and nav containers that handle 30% text expansion gracefully",
      "Use locale-prefixed routes with proper hreflang metadata for regional SEO",
      "Validate translated flows with native speakers on mobile viewports",
    ],
  },
  {
    slug: "connecting-website-to-donor-crm-workflows",
    title: "Connecting Your Web Platform to CRM & Automated Notification Workflows",
    category: "Procurement",
    image: "/images/blog_donor_crm.jpg",
    imageAlt: "CRM and automation workflow analytics illustration",
    date: "October 9, 2026",
    readTime: "6 min read",
    author: "Muchimuti Hope",
    authorRole: "AI & Workflow Automation Engineer",
    excerpt:
      "Eliminate manual spreadsheet exports by wiring inquiry forms, bookings, and alerts directly into your CRM, WhatsApp, and internal team channels.",
    sections: [
      {
        heading: "Closing the Gap Between Web Traffic and Operations",
        body: "When customer inquiries sit unread in a shared inbox, response times suffer. Automated server-side webhooks route leads directly into your CRM and trigger instant team notifications.",
      },
      {
        heading: "Resilient Queues and Data Hygiene",
        body: "Validate every payload server-side, deduplicate records cleanly, and queue external API calls so temporary third-party downtime never drops a customer request.",
      },
    ],
    keyTakeaways: [
      "Capture campaign attribution alongside every inquiry automatically",
      "Keep API keys strictly server-side behind validated webhook endpoints",
      "Pair CRM sync with instant WhatsApp or email confirmation for faster follow-up",
    ],
  },
  {
    slug: "integrating-mpesa-mobile-money-donations",
    title: "Integrating M-Pesa & Mobile Money Into Modern Web and Mobile Checkouts",
    category: "Feature",
    image: "/images/blog_mpesa_donations.jpg",
    imageAlt: "M-Pesa mobile payment flow illustration",
    date: "September 25, 2026",
    readTime: "5 min read",
    author: "James Muganzi",
    authorRole: "Founder & Lead Systems Architect",
    excerpt:
      "How to engineer reliable STK Push payment flows, idempotent webhook callbacks, and instant receipting for East African customers.",
    sections: [
      {
        heading: "Two-Tap Mobile Checkout With STK Push",
        body: "Eliminate manual Paybill and account-number entry errors by triggering Daraja or Paystack STK Push prompts directly from a clean phone-number input.",
      },
      {
        heading: "Idempotent Webhooks and Real-Time Status Feedback",
        body: "Design payment callbacks to be strictly idempotent and stream live confirmation states to the UI so users never wonder whether a transaction succeeded.",
      },
    ],
    keyTakeaways: [
      "Pair M-Pesa STK Push with card rails to serve both local and international customers",
      "Enforce idempotency keys on all payment webhook handlers",
      "Provide clear timeout recovery states so users never accidentally double-pay",
    ],
  },
  {
    slug: "web-accessibility-audits-wcag-aa",
    title:
      "Web Accessibility Audits: Meeting WCAG AA Standards for Public & Enterprise Platforms",
    category: "Compliance",
    image: "/images/blog_accessibility.jpg",
    imageAlt: "Web accessibility audit illustration",
    date: "September 11, 2026",
    readTime: "6 min read",
    author: "Jude Fabiano",
    authorRole: "Senior Frontend & Mobile Engineer",
    excerpt:
      "Accessible interfaces expand audience reach, strengthen SEO, and make digital services effortless to navigate with keyboards and assistive tech.",
    sections: [
      {
        heading: "Contrast, Semantics, and Keyboard Focus",
        body: "Meeting WCAG 2.1 AA starts with 4.5:1 body contrast, logical heading hierarchy, visible focus rings, and accessible form error states.",
      },
      {
        heading: "Testing Beyond Automated Scanners",
        body: "Automated linters catch only a fraction of usability barriers. Manual keyboard walkthroughs and screen-reader checks ensure every interactive flow truly works.",
      },
    ],
    keyTakeaways: [
      "Bake WCAG AA color contrast directly into your design system tokens",
      "Verify full keyboard navigation across dropdowns, modals, and forms",
      "Pair semantic HTML landmarks with descriptive labels on icon buttons",
    ],
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    id: "product-designer",
    title: "Product Designer (UI/UX)",
    department: "Design",
    location: "Nairobi · Hybrid",
    type: "Full-Time",
  },
  {
    id: "frontend-nextjs-engineer",
    title: "Frontend Engineer (Next.js & React Native)",
    department: "Engineering",
    location: "Nairobi · Remote",
    type: "Full-Time",
  },
  {
    id: "backend-python-engineer",
    title: "Backend & AI Systems Engineer (Python / FastAPI)",
    department: "Engineering",
    location: "Nairobi · Remote",
    type: "Full-Time",
  },
];
