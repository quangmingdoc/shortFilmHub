"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/nav";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header>
      <Link href="/" className="logo">
        Reel<span className="accent">Room</span>
      </Link>
      <nav>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={pathname === item.href ? "active" : ""}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="head-actions">
        <input className="search" placeholder="Tìm phim, đạo diễn, trường..." />
        <ThemeToggle />
        <Link href="/upload" className="btn-primary">
          + Nộp phim
        </Link>
        <div className="avatar" />
      </div>
    </header>
  );
}
