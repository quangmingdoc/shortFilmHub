import { AppShell } from "@/components/layout/app-shell";
import { SchoolPill } from "@/components/school/school-pill";
import { SCHOOLS } from "@/lib/mock-data";

export default function SchoolsPage() {
  return (
    <AppShell>
      <section>
        <div className="section-head">
          <div className="section-title">
            <span className="num mono">01</span>
            <h2>TẤT CẢ TRƯỜNG</h2>
          </div>
        </div>
        <div className="pills">
          {SCHOOLS.map((school) => (
            <SchoolPill key={school.id} school={school} />
          ))}
        </div>
      </section>
    </AppShell>
  );
}
