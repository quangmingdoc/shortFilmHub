import Link from "next/link";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        background: "var(--bg)",
        color: "var(--ink)",
      }}
    >
      <Link href="/" className="logo">
        Reel<span className="accent">Room</span>
      </Link>
      {children}
    </div>
  );
}
