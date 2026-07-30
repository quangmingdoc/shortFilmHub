import { AppShell } from "@/components/layout/app-shell";
import { SchoolPill } from "@/components/school/school-pill";
import { getSchools } from "@/lib/queries";

export default async function SchoolsPage() {
  const schools = await getSchools();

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
          {schools.map((school) => (
            <SchoolPill key={school.id} school={school} />
          ))}
        </div>
      </section>
    </AppShell>
  );
}
