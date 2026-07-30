export type NavItem = {
  label: string;
  href: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Khám phá", href: "/" },
  { label: "Trường học", href: "/schools" },
  { label: "Ê-kíp", href: "/crews" },
  { label: "Bảng xếp hạng", href: "/leaderboard" },
];
