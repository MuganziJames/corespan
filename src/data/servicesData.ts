import type { ValuePropItem } from "./siteData";

export interface ServiceDetailConfig {
  slug: string;
  href: string;
  badgeText: string;
  heroTitle: string;
  heroDescription: string;
  featuredSlugs: string[];
  showFeaturedStories: boolean;
  valuePropHeadingTop: string;
  valuePropHeadingAccent: string;
  valueProps: ValuePropItem[];
}

export const SERVICE_DETAILS: Record<
  "ui-design" | "ux-research" | "app-design",
  ServiceDetailConfig
> = {
  "ui-design": {
    slug: "ui-design",
    href: "/services/ui-design",
    badgeText: "CoreSpan Solutions · Product UI & Front-End Studio",
    heroTitle: "Your World-Class UI Design & Front-end Development Team",
    heroDescription:
      "Whether you are a software agency, start-up, enterprise, corporate company or Non-Profit, CoreSpan Solutions will be your UI Design & Front-end Development partner and help you implement your ambitious ideas.",
    featuredSlugs: [
      "jeruto-advocates-legal-platform",
      "workeafrica-job-matching-platform",
      "lintech-mobility-platform",
    ],
    showFeaturedStories: true,
    valuePropHeadingTop: "No more building amazing products",
    valuePropHeadingAccent: "with average looking UIs",
    valueProps: [
      {
        icon: "phonelink_setup",
        iconColorClass: "text-light-secondary",
        title: "No more average looking UIs",
        description:
          "Let us take care of this problem for you. Most backend teams are stretched thin on building UIs and designing user experiences. We help you focus on what you do best.",
      },
      {
        icon: "description",
        iconColorClass: "text-light-tertiary",
        title: "No Long-term contracts",
        description:
          "Minimize your risk of hiring unvetted freelance UI designers and front-end developers by partnering with our senior team on a per-project basis with zero overhead.",
      },
      {
        icon: "person_search",
        iconColorClass: "text-amber-highlight",
        title: "No more time wasted searching for designers",
        description:
          "We know better than anyone how hard it is to find talented, reliable, and competent designers and front-end engineers—our studio gives you a proven team from day one.",
      },
      {
        icon: "workspace_premium",
        iconColorClass: "text-light-tertiary",
        title: "Quality assurance is on us",
        description:
          "All deliverables you receive pass through our Principal Designers & Engineers across mobile, tablet, and desktop viewports at no extra cost.",
      },
      {
        icon: "verified_user",
        iconColorClass: "text-amber-highlight",
        title: "100% Money-back guarantee",
        description:
          "We will give you back without any questions, 100% of your money if you're not happy with our work by the first milestone. This will be binding and on contract.",
      },
      {
        icon: "palette",
        iconColorClass: "text-light-primary",
        title: "Do these resonate with you?",
        description: "Start from as low as KES 100,000 per project.",
        isCta: true,
      },
    ],
  },

  "ux-research": {
    slug: "ux-research",
    href: "/services/ux-research",
    badgeText: "CoreSpan Solutions · Evidence-Led UX Research",
    heroTitle: "Your World-Class UX Research Team",
    heroDescription:
      "Whether you are a software agency, start-up, enterprise, corporate company or Non-Profit, CoreSpan Solutions will be your UX Research partner and help you validate and ship your ambitious ideas.",
    featuredSlugs: [
      "workeafrica-job-matching-platform",
      "lintech-mobility-platform",
      "finovate-sacco-mobile-banking",
    ],
    showFeaturedStories: true,
    valuePropHeadingTop: "Stop guessing what your users want",
    valuePropHeadingAccent: "and build with real evidence",
    valueProps: [
      {
        icon: "forum",
        iconColorClass: "text-light-secondary",
        title: "Field & stakeholder interviews",
        description:
          "We talk directly to your users across East Africa and beyond to uncover real workflows, pain points, and unmet needs before a single screen is drawn.",
      },
      {
        icon: "troubleshoot",
        iconColorClass: "text-light-tertiary",
        title: "Usability testing & audits",
        description:
          "Watch real people navigate your product or prototype so you catch friction, drop-off points, and confusing flows early.",
      },
      {
        icon: "insights",
        iconColorClass: "text-amber-highlight",
        title: "Actionable research synthesis",
        description:
          "No 80-page decks that gather dust—you get clear journey maps, prioritized recommendations, and validated wireframes ready for engineering.",
      },
      {
        icon: "fact_check",
        iconColorClass: "text-light-tertiary",
        title: "Rigorous research standards",
        description:
          "Every study is led by experienced product researchers who recruit the right participants and run structured, unbiased sessions.",
      },
      {
        icon: "verified_user",
        iconColorClass: "text-amber-highlight",
        title: "100% Money-back guarantee",
        description:
          "We will give you back without any questions, 100% of your money if you're not happy with our work by the first milestone. This will be binding and on contract.",
      },
      {
        icon: "analytics",
        iconColorClass: "text-light-primary",
        title: "Need clarity before you build?",
        description: "Start from as low as KES 120,000 per study.",
        isCta: true,
      },
    ],
  },

  "app-design": {
    slug: "app-design",
    href: "/services/app-design",
    badgeText: "CoreSpan Solutions · Mobile & Web Application Studio",
    heroTitle: "Your World-Class App Design Team",
    heroDescription:
      "Whether you are a software agency, start-up, enterprise, corporate company or Non-Profit, CoreSpan Solutions will be your App Design & Engineering partner and help you ship apps users love.",
    featuredSlugs: [
      "tumasend-delivery-app",
      "finovate-sacco-mobile-banking",
      "mychama-savings-platform",
    ],
    showFeaturedStories: true,
    valuePropHeadingTop: "Design mobile & web apps",
    valuePropHeadingAccent: "users actually love opening",
    valueProps: [
      {
        icon: "smartphone",
        iconColorClass: "text-light-secondary",
        title: "Intuitive iOS, Android & web flows",
        description:
          "We craft native-feeling mobile and web application interfaces designed for low-bandwidth realities and busy everyday users.",
      },
      {
        icon: "touch_app",
        iconColorClass: "text-light-tertiary",
        title: "Interactive Figma prototypes",
        description:
          "Test every tap, transition, and edge case in a clickable prototype before your engineering team writes a line of production code.",
      },
      {
        icon: "widgets",
        iconColorClass: "text-amber-highlight",
        title: "Scalable design systems",
        description:
          "Hand-off comes with documented component libraries, tokens, and responsive states so developers ship faster with zero guesswork.",
      },
      {
        icon: "workspace_premium",
        iconColorClass: "text-light-tertiary",
        title: "Principal-led design reviews",
        description:
          "Every screen and micro-interaction is vetted by our senior product engineers and designers for clarity, hierarchy, and platform ergonomics.",
      },
      {
        icon: "verified_user",
        iconColorClass: "text-amber-highlight",
        title: "100% Money-back guarantee",
        description:
          "We will give you back without any questions, 100% of your money if you're not happy with our work by the first milestone. This will be binding and on contract.",
      },
      {
        icon: "apps",
        iconColorClass: "text-light-primary",
        title: "Building your next app?",
        description: "Start from as low as KES 180,000 per project.",
        isCta: true,
      },
    ],
  },
};
