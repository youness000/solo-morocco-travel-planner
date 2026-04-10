export type NavigationItem = {
  href: string;
  label: string;
  description: string;
};

export const navigationItems: NavigationItem[] = [
  {
    href: "/",
    label: "Home",
    description: "Overview and section previews",
  },
  {
    href: "/cities",
    label: "Cities",
    description: "City ideas and pacing notes",
  },
  {
    href: "/trips",
    label: "Trips",
    description: "Starter itineraries",
  },
  {
    href: "/essentials",
    label: "Essentials",
    description: "Logistics and prep",
  },
  {
    href: "/auth",
    label: "Auth",
    description: "Sign in and account space",
  },
];
