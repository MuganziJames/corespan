export interface CaseStudy {
  slug: string;
  shortName: string;
  tagline: string;
  title: string;
  client: string;
  category: "Web Platforms" | "Mobile Apps" | "AI & Systems";
  image: string;
  imageAlt: string;
  metric: string;
  timeline: string;
  summary: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  deliverables: string[];
  techStack: string[];
  links?: { label: string; href: string }[];
  featuredOnHome?: boolean;
  featuredOnServices?: boolean;
}

export interface Testimonial {
  id: string;
  headline: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
}

export interface ServicePillar {
  title: string;
  shortTitle: string;
  icon: string;
  href: string;
}

export interface ValuePropItem {
  icon: string;
  iconColorClass: string;
  title: string;
  description: string;
  isCta?: boolean;
}

export const SERVICE_NAV_ITEMS = [
  {
    label: "Website Design & Development",
    href: "/services",
    icon: "devices",
  },
  {
    label: "UI Design",
    href: "/services/ui-design",
    icon: "design_services",
  },
  {
    label: "UX Research",
    href: "/services/ux-research",
    icon: "manage_search",
  },
  {
    label: "App Design",
    href: "/services/app-design",
    icon: "smartphone",
  },
];

export const COMPANY_NAV_ITEMS = [
  {
    label: "About CoreSpan",
    href: "/company",
    icon: "apartment",
  },
  {
    label: "Our Team",
    href: "/team",
    icon: "groups",
  },
  {
    label: "Blog",
    href: "/blog",
    icon: "article",
  },
  {
    label: "Careers",
    href: "/careers",
    icon: "work",
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    title: "Website Design & Development",
    shortTitle: "Website Design",
    icon: "devices",
    href: "/services",
  },
  {
    title: "UI/UX Product Design",
    shortTitle: "UI/UX Design",
    icon: "design_services",
    href: "/services/ui-design",
  },
  {
    title: "UX Research & Strategy",
    shortTitle: "UX Research",
    icon: "manage_search",
    href: "/services/ux-research",
  },
  {
    title: "Mobile App Design",
    shortTitle: "App Design",
    icon: "smartphone",
    href: "/services/app-design",
  },
];

export const PARTNER_LOGOS = [
  { name: "JERUTO ADVOCATES", icon: "balance", style: "icon-label" as const },
  { name: "LINTECH MOBILITY", icon: "directions_car", style: "icon-label" as const },
  { name: "WORKEAFRICA", style: "underline" as const },
  { name: "FINOVATE", icon: "account_balance", style: "icon-small" as const },
  { name: "TUMASEND", style: "tight" as const },
  { name: "chupachap", style: "lowercase" as const },
  { name: "DETENT", icon: "verified_user", style: "icon-label" as const },
  { name: "DATUM", style: "underline" as const },
  { name: "MANDREL", icon: "architecture", style: "icon-label" as const },
  { name: "BIZNAPAGES", style: "tight" as const },
  { name: "MYCHAMA", icon: "savings", style: "icon-small" as const },
  { name: "nairobi feline sanctuary", style: "lowercase" as const },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "jeruto-advocates-legal-platform",
    shortName: "Jeruto Advocates",
    tagline: "Legal web flagship and structured client & matter database system.",
    title:
      "Lynne Jeruto & Company Advocates — Legal Platform & Matter Database",
    client: "Lynne Jeruto & Company Advocates",
    category: "Web Platforms",
    image: "/images/shot_jeruto.jpg",
    imageAlt: "Lynne Jeruto & Company Advocates live landing page",
    metric: "Unified legal web & client database",
    timeline: "Live",
    summary:
      "A bespoke web platform paired with an internal relational database system managing client records, legal consultations, and matter documentation across five core practice areas—litigation, conveyancing, corporate, family law, and ADR.",
    challenge:
      "The firm needed an authoritative digital presence reflecting its legal precision alongside a dependable internal database system to organize client matters, consultations, case files, and practice documentation securely.",
    solution:
      "CoreSpan engineered the custom production web platform at jerutoadvocates.com integrated with a structured PostgreSQL database system for client intake, consultation tracking, matter categorization, and rapid internal retrieval.",
    outcomes: [
      "Launched a fast, editorial-grade legal web platform covering all five core practice areas",
      "Centralized client consultations, case files, and firm records in one structured database",
      "Streamlined consultation scheduling and client intake across desktop and mobile",
    ],
    deliverables: [
      "Bespoke Law Firm Web Platform",
      "Client & Matter Database System",
      "Consultation Intake Workflows",
      "Technical SEO & Performance",
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Database Design", "SEO"],
    links: [{ label: "Visit website", href: "https://jerutoadvocates.com/" }],
    featuredOnHome: true,
    featuredOnServices: true,
  },
  {
    slug: "lintech-mobility-platform",
    shortName: "Lintech Mobility",
    tagline: "Multi-application automotive operations platform, workshop admin, and client portal.",
    title:
      "Lintech Mobility — Automotive Operations & Client Service Platform",
    client: "Lintech Mobility",
    category: "Web Platforms",
    image: "/images/shot_lintech.jpg",
    imageAlt: "Lintech Automobile Garage live landing page and client portal",
    metric: "300+ new clients in five months",
    timeline: "Live",
    summary:
      "Three connected web applications—a public flagship, workshop administration system, and customer self-service Vehicle Health portal—running on a shared Node.js REST API and PostgreSQL database with automated Twilio WhatsApp and SMS service updates.",
    challenge:
      "Appointments, vehicle inspections, mechanic assignments, spare-parts inventory, and invoicing operated across disconnected tools, leaving vehicle owners without visibility into their service history.",
    solution:
      "CoreSpan architected a unified Node.js, Prisma, and PostgreSQL backend powering vehicle records, work orders, inspections, inventory, and invoicing with JWT/RBAC access control, automated WhatsApp notifications, and local search optimization.",
    outcomes: [
      "Contributed to 300+ new clients acquired within five months of launch",
      "Generated 1,206 Google Business Profile views (937 mobile) from June to October",
      "Unified vehicle history, work orders, invoicing, and automated WhatsApp alerts on one stack",
    ],
    deliverables: [
      "Public Web Flagship & Technical SEO",
      "Workshop Administration System",
      "Customer Vehicle Health Portal",
      "Node.js REST API & PostgreSQL",
    ],
    techStack: ["Node.js", "REST API", "Prisma", "PostgreSQL", "JWT / RBAC", "Twilio WhatsApp"],
    links: [{ label: "Visit website", href: "https://lintechmobility.co.ke" }],
    featuredOnHome: true,
    featuredOnServices: true,
  },
  {
    slug: "workeafrica-job-matching-platform",
    shortName: "WorkeAfrica",
    tagline: "AI-powered job discovery dashboard and pgvector semantic matching engine.",
    title:
      "WorkeAfrica — AI Job Discovery & Semantic Talent Matching Platform",
    client: "WorkeAfrica",
    category: "AI & Systems",
    image: "/images/showcase_workeafrica.jpg",
    imageAlt: "WorkeAfrica AI talent discovery dashboard mockup",
    metric: "pgvector HNSW semantic matching",
    timeline: "Production",
    summary:
      "An end-to-end talent platform pairing a Next.js 16 candidate dashboard with a distributed FastAPI backend using OpenAI embeddings, PostgreSQL pgvector with HNSW similarity indexing, background Celery/Redis CV parsing, and Paystack billing.",
    challenge:
      "Job seekers across Africa face fragmented listings and brittle keyword filters that miss qualified candidates, while manual profile entry creates steep onboarding drop-off.",
    solution:
      "We built the Next.js 16 / React 19 dashboard with automated CV extraction and real-time job filtering alongside a FastAPI matching engine delivering personalized alerts across WhatsApp, Telegram, and email.",
    outcomes: [
      "Automated CV extraction converts uploaded resumes directly into structured candidate profiles",
      "Sub-second vector similarity matching replaces rigid keyword filtering",
      "Multi-channel job alerts delivered via WhatsApp, Telegram, and email with Paystack tiers",
    ],
    deliverables: [
      "Next.js 16 Candidate Dashboard",
      "FastAPI & pgvector Matching Engine",
      "Async Celery / Redis CV Pipeline",
      "Paystack & Multi-Channel Alerts",
    ],
    techStack: ["Next.js 16", "React 19", "FastAPI", "PostgreSQL / pgvector", "Celery & Redis", "Paystack"],
    featuredOnHome: true,
    featuredOnServices: true,
  },
  {
    slug: "detent-ai-agent-security-proxy",
    shortName: "Detent",
    tagline: "Deterministic execution control plane and security proxy for autonomous AI agents.",
    title:
      "Detent — Deterministic Execution Control Plane for Autonomous AI Agents",
    client: "CoreSpan Engineering",
    category: "AI & Systems",
    image: "/images/showcase_detent.jpg",
    imageAlt: "Detent AI agent security control plane interface",
    metric: "Zero-trust policy & audit proxy",
    timeline: "System",
    summary:
      "Autonomous agents fail unpredictably when granted raw tool access. Detent sits between an agent and external systems as a deterministic security proxy—enforcing strict execution policies, guardrails, and immutable audit logs before any action runs.",
    challenge:
      "Autonomous LLM agents behave unpredictably when given direct API or tool credentials—prompt-level instructions alone cannot guarantee compliance or block destructive calls.",
    solution:
      "Detent operates outside the model context as a deterministic gateway, validating every proposed tool call against declarative policy rules and recording a full audit trail prior to execution.",
    outcomes: [
      "Enforces hard execution boundaries outside the LLM so policies cannot be bypassed by prompts",
      "Records complete, deterministic audit logs across every autonomous tool invocation",
      "Integrates cleanly in front of existing agent runtimes and enterprise APIs",
    ],
    deliverables: [
      "Deterministic Security Proxy",
      "Declarative Policy Engine",
      "Agent Guardrail Pipeline",
      "Immutable Execution Audit Log",
    ],
    techStack: ["Python", "AI Infrastructure", "Security Proxy", "Policy Engine", "Agent Guardrails"],
  },
  {
    slug: "datum-structural-compliance-linter",
    shortName: "Datum",
    tagline: "Automated structural CI/CD linter auditing engineering deliverables against design codes.",
    title:
      "Datum — Structural Building Graph & Automated Code-Compliance Linter",
    client: "CoreSpan Engineering",
    category: "AI & Systems",
    image: "/images/showcase_datum.jpg",
    imageAlt: "Datum structural engineering Building Graph compliance display",
    metric: "Eurocode 2 · BS 8110 · ACI 318",
    timeline: "System",
    summary:
      "Structural teams still catch compliance errors through slow manual reviews. Datum ingests drawings, calculation packs, schedules, and BIM models into a unified Building Graph, then runs automated compliance audits against Eurocode 2, BS 8110, and ACI 318.",
    challenge:
      "Engineering practices rely on manual cross-checking across PDFs, spreadsheets, and BIM schedules to spot design-code discrepancies late in review cycles.",
    solution:
      "Datum normalizes fragmented structural deliverables into a single queryable Building Graph and executes continuous-integration rule checks against international concrete design standards.",
    outcomes: [
      "Unifies drawings, calculation packs, schedules, and BIM data into one Building Graph",
      "Automates code-compliance verification across Eurocode 2, BS 8110, and ACI 318",
      "Surfaces cross-document discrepancies in minutes rather than manual review rounds",
    ],
    deliverables: [
      "Unified Building Graph Engine",
      "Multi-Code Compliance Ruleset",
      "Deliverable Ingestion Pipeline",
      "Automated Compliance Reports",
    ],
    techStack: ["AEC Tech", "Graph Architecture", "Monorepo", "Eurocode 2", "BS 8110", "ACI 318"],
  },
  {
    slug: "mandrel-rebar-optimization",
    shortName: "Mandrel",
    tagline: "Reinforced concrete rebar detailing and cutting-stock optimization platform.",
    title:
      "Mandrel — Rebar Detailing & Cutting-Stock Optimization Engine",
    client: "CoreSpan Engineering",
    category: "AI & Systems",
    image: "/images/showcase_mandrel.jpg",
    imageAlt: "Mandrel rebar detailing cross-section and cutting-stock schedule",
    metric: "Minimized steel bar offcut waste",
    timeline: "System",
    summary:
      "Material waste in reinforced concrete construction often begins at the detailing desk. Mandrel automates beam and column rebar detailing under Eurocode 2 and runs mathematical cutting-stock optimization to cut manual overhead and steel offcuts.",
    challenge:
      "Manual bar scheduling for structural beams and columns is repetitive and frequently yields suboptimal stock cutting plans that waste reinforcing steel on site.",
    solution:
      "Mandrel combines Eurocode 2 structural detailing rules with combinatorial cutting-stock algorithms to output lean, fabrication-ready bar bending and cutting schedules.",
    outcomes: [
      "Automates repetitive Eurocode 2 beam and column rebar detailing calculations",
      "Reduces reinforcing steel offcut waste via mathematical cutting-stock optimization",
      "Outputs clear, fabrication-ready schedules for structural teams",
    ],
    deliverables: [
      "Eurocode 2 Detailing Engine",
      "Cutting-Stock Optimizer",
      "Fabrication Schedule Generator",
    ],
    techStack: ["Python", "Combinatorial Optimization", "Structural Engineering", "Eurocode 2"],
  },
  {
    slug: "chupachap-ecommerce-platform",
    shortName: "ChupaChap",
    tagline: "High-speed React commerce storefront with real-time stock control and M-Pesa Daraja.",
    title:
      "ChupaChap — Custom React E-Commerce Platform & M-Pesa Checkout",
    client: "ChupaChap Kenya",
    category: "Web Platforms",
    image: "/images/case_study_alko.jpg",
    imageAlt: "ChupaChap online wines and spirits storefront showcase",
    metric: "Direct M-Pesa Daraja checkout",
    timeline: "Production",
    summary:
      "A complete migration of a Kenyan online beverage store from a sluggish WordPress setup into a fast custom React storefront backed by a REST API, SQL inventory management, Google Geolocation delivery routing, and M-Pesa Daraja payments.",
    challenge:
      "The legacy WordPress store suffered from slow mobile catalog browsing and cumbersome inventory updates during peak delivery windows.",
    solution:
      "We rebuilt the customer storefront in React and Tailwind CSS atop a dedicated REST API and SQL backend, giving store operators direct stock control and customers seamless M-Pesa STK Push checkout.",
    outcomes: [
      "Substantially faster catalog filtering and mobile checkout compared to WordPress",
      "Direct stock and order management without third-party plugin overhead",
      "Seamless payment options across M-Pesa Daraja API and pay-on-delivery",
    ],
    deliverables: [
      "Custom React Storefront",
      "Inventory & Order REST API",
      "M-Pesa Daraja Integration",
      "Geolocation Delivery Addressing",
    ],
    techStack: ["React", "Tailwind CSS", "REST API", "SQL", "M-Pesa Daraja", "Geolocation"],
    featuredOnServices: true,
  },
  {
    slug: "biznapages-business-platform",
    shortName: "Biznapages",
    tagline: "Corporate business software, web solutions, and enterprise IT services flagship.",
    title:
      "Biznapages Systems — Corporate Software & Business Solutions Platform",
    client: "Biznapages Systems Ltd",
    category: "Web Platforms",
    image: "/images/case_study_otb.jpg",
    imageAlt: "Biznapages Systems corporate software platform showcase",
    metric: "1,200+ businesses supported",
    timeline: "Live",
    summary:
      "Digital flagship and client acquisition platform for a Kenyan software and IT solutions provider delivering custom operational modules, web engineering, and 24/7 technical support to organizations across 25+ industries.",
    challenge:
      "Growing SMEs and enterprises needed a clear, credible platform to evaluate custom business software modules, web services, and ongoing IT support.",
    solution:
      "Designed and maintained the Biznapages web platform highlighting modular business software capabilities, industry solutions, and direct consultation workflows.",
    outcomes: [
      "Supports a business technology ecosystem serving 1,200+ businesses across 25+ industries",
      "Clarified software modules, web engineering, and support offerings in one structured portal",
      "Streamlined prospective client consultations and onboarding inquiries",
    ],
    deliverables: [
      "Corporate Web Platform",
      "Solutions Information Architecture",
      "Lead Capture & Inquiry Workflows",
    ],
    techStack: ["Web Platform", "UI Engineering", "CMS Architecture", "SEO"],
    links: [{ label: "Visit website", href: "https://biznapages.co.ke/" }],
  },
  {
    slug: "nairobi-feline-sanctuary",
    shortName: "Nairobi Feline Sanctuary",
    tagline: "Animal welfare adoption portal with integrated PayPal, M-Changa, and M-Pesa giving.",
    title:
      "Nairobi Feline Sanctuary — Adoption Portal & Multi-Rail Donations Hub",
    client: "Nairobi Feline Sanctuary",
    category: "Web Platforms",
    image: "/images/case_study_maarifa.jpg",
    imageAlt: "Nairobi Feline Sanctuary adoption and donation portal showcase",
    metric: "PayPal · M-Changa · M-Pesa",
    timeline: "Live",
    summary:
      "A non-profit web platform supporting medical rescue and family adoptions in Nairobi, engineered with three integrated payment rails—M-Pesa, M-Changa, and PayPal—so both Kenyan and international supporters can contribute effortlessly.",
    challenge:
      "Local and international donors needed a trustworthy, low-friction way to fund veterinary care and browse rescued animals available for adoption.",
    solution:
      "Delivered an accessible sanctuary portal pairing rescue profiles and adoption applications with multi-currency local and diaspora donation gateways.",
    outcomes: [
      "Unified Kenyan mobile money giving (M-Pesa, M-Changa) with international PayPal contributions",
      "Simplified adoption discovery and family application inquiries",
      "Reduced friction for recurring sanctuary supporters",
    ],
    deliverables: [
      "Non-Profit Web Platform",
      "Multi-Rail Donation Integration",
      "Adoption Showcase & Intake Flows",
    ],
    techStack: ["Web Platform", "PayPal API", "M-Changa", "M-Pesa"],
    links: [
      {
        label: "Visit website",
        href: "https://www.nairobifelinesanctuary.com/",
      },
    ],
  },
  {
    slug: "finovate-sacco-mobile-banking",
    shortName: "Finovate",
    tagline: "On-the-go SACCO mobile banking, loan tracking, and shared Chama group accounts.",
    title:
      "Finovate — Mobile Banking & Digital Chama Platform for SACCO Members",
    client: "Finovate · SACCO Kenya",
    category: "Mobile Apps",
    image: "/images/case_study_bossmoney.jpg",
    imageAlt: "Finovate mobile banking and Chama finance showcase",
    metric: "Published on Google Play",
    timeline: "Live",
    summary:
      "A React Native mobile banking application enabling Kenyan SACCO members to deposit, withdraw, track savings goals, apply for loans, and manage shared Chama group accounts from their phones.",
    challenge:
      "Cooperative members relied on physical branch visits for routine transactions, while Chama savings groups lacked a transparent digital ledger for shared contributions.",
    solution:
      "Built a cross-platform React Native mobile app connected to a PHP/SQL REST backend handling member wallets, loan application tracking, and multi-member Chama governance.",
    outcomes: [
      "Brought deposits, withdrawals, balance checks, and loan tracking onto members' phones",
      "Enabled Chama groups to manage shared contributions and accounts digitally",
      "Shipped to production on Google Play for cooperative members across Kenya",
    ],
    deliverables: [
      "Mobile Banking UI/UX",
      "React Native Mobile App",
      "Chama Shared Account Flows",
      "REST API & SQL Ledger",
    ],
    techStack: ["React Native", "REST API", "PHP", "SQL"],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.finovate_sacco",
      },
    ],
  },
  {
    slug: "tumasend-delivery-app",
    shortName: "Tumasend",
    tagline: "Paired Client and Rider delivery apps with geolocation pricing, live tracking, and chat.",
    title:
      "Tumasend — On-Demand Geolocation Delivery Apps for Clients & Riders",
    client: "Tumasend",
    category: "Mobile Apps",
    image: "/images/case_study_visitrwanda.jpg",
    imageAlt: "Tumasend mobile courier and dispatch application showcase",
    metric: "Live GPS dispatch & rider chat",
    timeline: "Delivered",
    summary:
      "A dual-app on-demand logistics system connecting businesses with nearby riders—using Google Geolocation to compute distances, calculate delivery fees, dispatch couriers, stream live map tracking, and host in-app rider chat.",
    challenge:
      "Businesses faced unpredictable courier pricing and zero parcel visibility once packages left their premises.",
    solution:
      "Engineered dedicated Client and Rider React Native apps backed by Firebase, Google Maps, and Geolocation APIs for automated fare calculation, instant dispatch, live route tracking, and direct messaging.",
    outcomes: [
      "Automated distance-based fee calculation and nearest-rider assignment",
      "Real-time courier map tracking from pickup through completed delivery",
      "In-app client-to-rider messaging eliminating missed handoffs",
    ],
    deliverables: [
      "Client Booking Mobile App",
      "Rider Dispatch Mobile App",
      "Geolocation Fare Engine",
      "Firebase Real-Time Sync & Chat",
    ],
    techStack: ["React Native", "JavaScript", "Firebase", "Google Maps", "Geolocation"],
  },
  {
    slug: "mychama-savings-platform",
    shortName: "MyChama",
    tagline: "Digital group savings, member loan issuance, and multi-member withdrawal approvals.",
    title:
      "MyChama — Digital Savings Group, Loans & Governance Application",
    client: "MyChama Kenya",
    category: "Mobile Apps",
    image: "/images/case_study_cowsoko.jpg",
    imageAlt: "MyChama digital savings group platform showcase",
    metric: "Automated Chama ledger & approvals",
    timeline: "Production",
    summary:
      "A mobile financial management platform digitizing Kenyan savings groups (Chamas)—handling monthly member contributions, loan issuance, multi-member withdrawal approvals, and transparent group accounting.",
    challenge:
      "Informal savings groups routinely manage contributions and loans across paper notebooks and chat threads, leading to reconciliation errors and governance disputes.",
    solution:
      "Built a React Native application over a structured PHP and SQL backend so group officials and members can record contributions, issue loans, vote on withdrawal approvals, and audit balances in real time.",
    outcomes: [
      "Replaced manual spreadsheet ledgers with transparent member-accessible accounts",
      "Digitized multi-signatory approval workflows for member loans and withdrawals",
      "Streamlined monthly contribution tracking and group financial reporting",
    ],
    deliverables: [
      "React Native Mobile App",
      "Contribution & Loan Workflows",
      "Withdrawal Approval Engine",
      "Backend API & SQL Ledger",
    ],
    techStack: ["React Native", "JavaScript", "PHP", "SQL"],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "edwin-seno",
    headline:
      "They really emphasize minimalist, easy-to-understand, intuitive solutions.",
    quote:
      "CoreSpan Solutions improved our user adoption with clean, intuitive UX/UI and rock-solid engineering. They have a keen eye for detail and communicate openly at every milestone.",
    author: "Operations Lead",
    role: "Enterprise Software Partner",
    initials: "EL",
    avatarBg: "bg-light-tertiary-container",
    avatarText: "text-light-on-tertiary-container",
  },
  {
    id: "victor-otieno",
    headline:
      "Real professionals with a keen eye on functionality and aesthetics",
    quote:
      "CoreSpan got us from concept to MVP to an actual product in the market with real customers and traction. We couldn't have asked for a more reliable technology partner.",
    author: "Product Founder",
    role: "Mobility & Operations Client",
    initials: "PF",
    avatarBg: "bg-light-primary-container",
    avatarText: "text-light-on-primary-container",
  },
  {
    id: "elias-kibathi",
    headline: "Their efficiency, timeliness, and dedication were impressive",
    quote:
      "Following launch, our customer inquiries and search visibility grew significantly. The team brings a hands-on engineering discipline, communicating seamlessly from kickoff to deployment.",
    author: "Managing Partner",
    role: "Legal & Advisory Client",
    initials: "MP",
    avatarBg: "bg-light-secondary-container",
    avatarText: "text-light-on-secondary-container",
  },
];

export const SERVICES_VALUE_PROPS: ValuePropItem[] = [
  {
    icon: "web",
    iconColorClass: "text-light-secondary",
    title: "Custom-built for your brand",
    description:
      "Every site is designed from scratch around your story, audience, and goals—never a cookie-cutter theme that looks like everyone else.",
  },
  {
    icon: "speed",
    iconColorClass: "text-light-tertiary",
    title: "Fast, accessible & SEO-ready",
    description:
      "Clean semantic markup, Core Web Vitals optimization, and WCAG-conscious contrast so supporters and customers find you effortlessly.",
  },
  {
    icon: "hub",
    iconColorClass: "text-amber-highlight",
    title: "Seamless CMS & payment workflows",
    description:
      "From Next.js and headless CMS setups to M-Pesa, Paystack, Stripe, and CRM integrations, your team can operate without friction.",
  },
  {
    icon: "workspace_premium",
    iconColorClass: "text-light-tertiary",
    title: "Principal-led quality assurance",
    description:
      "Every page is reviewed across mobile, tablet, and desktop viewports by our senior designers and engineers before launch.",
  },
  {
    icon: "verified_user",
    iconColorClass: "text-amber-highlight",
    title: "100% Money-back guarantee",
    description:
      "We will give you back without any questions, 100% of your money if you're not happy with our work by the first milestone. This will be binding and on contract.",
  },
  {
    icon: "rocket_launch",
    iconColorClass: "text-light-primary",
    title: "Ready to launch your new site?",
    description: "Start from as low as KES 150,000 per project.",
    isCta: true,
  },
];
