import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { CREWS } from "@/lib/mock-data";

export default function CrewsPage() {
  return (
    <AppShell>
      <section>
        <div className="section-head">
          <div className="section-title">
            <span className="num mono">01</span>
            <h2>Ê-KÍP</h2>
          </div>
        </div>
        <div className="grid4">
          {CREWS.map((crew) => (
            <Link key={crew.id} href={`/crews/${crew.slug}`} className="card">
              <div className="card-body">
                <div className="card-title">{crew.name}</div>
                <div className="card-meta">{crew.memberCount} thành viên</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
