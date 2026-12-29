import type { ReactNode } from "react";

interface StudioIconProps {
  name: string;
  className?: string;
}

const ICON_PATHS: Record<string, ReactNode> = {
  balance: (
    <>
      <path d="M12 3v18M5 7h14M7 7l-3 6h6l-3-6Zm10 0-3 6h6l-3-6ZM8 21h8" />
    </>
  ),
  directions_car: (
    <>
      <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11" />
      <rect x="3" y="11" width="18" height="6" rx="1.5" />
      <path d="M6 17v2M18 17v2M7 14h.01M17 14h.01" />
    </>
  ),
  account_balance: (
    <>
      <path d="M3 10h18M4 21h16M6 10v8M10 10v8M14 10v8M18 10v8M12 3 3 8h18L12 3Z" />
    </>
  ),
  verified_user: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" />
      <path d="m9.5 12 1.8 1.8 3.5-3.6" />
    </>
  ),
  verified: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  check_circle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  architecture: (
    <>
      <path d="M12 3v3M5 20l7-14 7 14M7.5 15h9" />
    </>
  ),
  savings: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v8M9.5 10.5c0-1 1.1-1.5 2.5-1.5s2.5.5 2.5 1.5-1 1.5-2.5 1.5-2.5.5-2.5 1.5 1.1 1.5 2.5 1.5 2.5-.5 2.5-1.5" />
    </>
  ),
  web: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
    </>
  ),
  speed: (
    <>
      <path d="M4.5 17a8.5 8.5 0 1 1 15 0" />
      <path d="M12 14l4-4" />
      <circle cx="12" cy="14" r="1.5" />
    </>
  ),
  hub: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="M9.8 10.2 6.6 7.4M14.2 10.2l3.2-2.8M9.8 13.8l-3.2 2.8M14.2 13.8l3.2 2.8" />
    </>
  ),
  workspace_premium: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="M9 13.5 7.5 21 12 18.5 16.5 21 15 13.5" />
    </>
  ),
  rocket_launch: (
    <>
      <path d="M5 19c1-3 3-5 6-6l6-6c1.5-1.5 2.5-3 3-4-1 .5-2.5 1.5-4 3l-6 6c-1 3-3 5-6 6Z" />
      <path d="M9 15l-4-1 2-3M15 9l1 4-3 2" />
    </>
  ),
  phonelink_setup: (
    <>
      <rect x="6" y="3" width="12" height="18" rx="2" />
      <path d="M10 17h4M10 8l2 2 2-2" />
    </>
  ),
  description: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  person_search: (
    <>
      <circle cx="10" cy="8" r="3.5" />
      <path d="M4 19a6 6 0 0 1 9-5.2" />
      <circle cx="17" cy="16" r="3" />
      <path d="m19.2 18.2 2 2" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H13a1.5 1.5 0 0 1 0-3h3.5A4.5 4.5 0 0 0 12 3Z" />
      <circle cx="8" cy="10" r="1" />
      <circle cx="11" cy="7.5" r="1" />
      <circle cx="15" cy="8" r="1" />
    </>
  ),
  forum: (
    <>
      <path d="M4 5h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-5 3V7a2 2 0 0 1 2-2Z" />
      <path d="M18 9h2a1 1 0 0 1 1 1v9l-3-2h-6" />
    </>
  ),
  troubleshoot: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5M8 11h2l1-2 2 4 1-2h2" />
    </>
  ),
  insights: (
    <>
      <path d="M4 18 9 12l4 3 7-8" />
      <path d="M16 7h4v4" />
    </>
  ),
  fact_check: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 10h4M7 14h4M14 12l1.5 1.5L18 11" />
    </>
  ),
  analytics: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M8 16v-4M12 16V9M16 16v-6" />
    </>
  ),
  smartphone: (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M10.5 18h3M10 6h4" />
    </>
  ),
  touch_app: (
    <>
      <path d="M12 11V6.5a1.5 1.5 0 0 1 3 0V11" />
      <path d="M9 14v-2.5a1.5 1.5 0 0 1 3 0" />
      <path d="M15 11.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-12 0v-2a1.5 1.5 0 0 1 3 0" />
    </>
  ),
  widgets: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <path d="m17.5 13 3.5 3.5-3.5 3.5-3.5-3.5L17.5 13Z" />
    </>
  ),
  apps: (
    <>
      <rect x="4" y="4" width="4" height="4" rx="1" />
      <rect x="10" y="4" width="4" height="4" rx="1" />
      <rect x="16" y="4" width="4" height="4" rx="1" />
      <rect x="4" y="10" width="4" height="4" rx="1" />
      <rect x="10" y="10" width="4" height="4" rx="1" />
      <rect x="16" y="10" width="4" height="4" rx="1" />
      <rect x="4" y="16" width="4" height="4" rx="1" />
      <rect x="10" y="16" width="4" height="4" rx="1" />
      <rect x="16" y="16" width="4" height="4" rx="1" />
    </>
  ),
};

export function StudioIcon({ name, className = "w-5 h-5" }: StudioIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {ICON_PATHS[name] ?? <circle cx="12" cy="12" r="8" />}
    </svg>
  );
}
