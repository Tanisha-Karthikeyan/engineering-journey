import type { NavigationItem } from "@/lib/types";

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  {
    title: "Dashboard",
    href: "/",
  },
  {
    title: "Journey",
    href: "/journey",
  },
  {
    title: "Problems",
    href: "/problems",
  },
] as const;
