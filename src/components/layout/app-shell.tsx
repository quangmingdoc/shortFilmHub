import { ReactNode } from "react";
import { SiteRail } from "./site-rail";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app">
      <SiteRail />
      <div className="main">
        <SiteHeader />
        {children}
        <SiteFooter />
      </div>
    </div>
  );
}
