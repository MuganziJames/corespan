export interface TeamMember {
  slug: string;
  initials: string;
  name: string;
  role: string;
  discipline: string;
  bio: string;
  specialties: string[];
  links: { label: string; href: string }[];
  avatarBg: string;
  avatarText: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: "james-muganzi",
    initials: "JM",
    name: "James Muganzi",
    role: "Founder & Lead Systems Architect",
    discipline: "SYSTEMS & AI",
    bio: "Architects production-grade APIs, distributed backend infrastructure, and AI-enabled workflows powering CoreSpan's flagship platforms across mobility, talent intelligence, and enterprise systems.",
    specialties: ["Python & FastAPI", "Distributed Systems", "AI Infrastructure"],
    links: [
      { label: "Portfolio", href: "https://v2.jamesdev.site" },
      { label: "GitHub", href: "https://github.com/MuganziJames" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/jamesmuganzi/" },
    ],
    avatarBg: "bg-light-primary",
    avatarText: "text-light-on-primary",
  },
  {
    slug: "jude-fabiano",
    initials: "JF",
    name: "Jude Fabiano",
    role: "Senior Frontend & Mobile Engineer",
    discipline: "FRONTEND & MOBILE",
    bio: "Leads web and native mobile interface engineering, translating design systems into fast, resilient React, Next.js, and React Native products across WorkeAfrica, fintech, and commerce.",
    specialties: ["Next.js & TypeScript", "React Native", "Design Systems"],
    links: [
      { label: "Portfolio", href: "https://www.judefabianodev.com" },
      { label: "GitHub", href: "https://github.com/Judefabi" },
      { label: "LinkedIn", href: "https://linkedin.com/in/judefabiano" },
    ],
    avatarBg: "bg-light-tertiary-container",
    avatarText: "text-light-on-tertiary-container",
  },
  {
    slug: "muchimuti-hope",
    initials: "MH",
    name: "Muchimuti Hope",
    role: "AI & Workflow Automation Engineer",
    discipline: "AI & AUTOMATION",
    bio: "Builds intelligent workflow automations and applied AI pipelines focused on operational efficiency, digital safety, and responsible human-centered technology.",
    specialties: ["Applied AI", "Workflow Automation", "Python"],
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/muchimuti-hope-614846362/",
      },
    ],
    avatarBg: "bg-light-secondary-container",
    avatarText: "text-light-on-secondary-container",
  },
];
