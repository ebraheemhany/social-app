import { Bell, Bookmark, House, Search, Users } from "lucide-react";

// Labels are translated where they are rendered
export const topItems = [
  { href: "/", label: "Home", icon: House },
  { href: "/explore", label: "Explore", icon: Search },
  { href: "/frinds", label: "Friends", icon: Users },
  { href: "/saved", label: "Saved", icon: Bookmark },
];

export const bottomItems = [
  ...topItems.slice(0, 3),
  { href: "/Notifications", label: "Notifications", icon: Bell },
];
