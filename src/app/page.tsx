import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { FilmHero } from "@/components/film/film-hero";
import { FilmGrid } from "@/components/film/film-grid";
import { SchoolPill } from "@/components/school/school-pill";
import { FEATURED_FILM, FILMS, SCHOOLS } from "@/lib/mock-data";

export default function DiscoverPage() {
  return (
    <AppShell>
      <FilmHero film={FEATURED_FILM} />

      <section>
        <div className="section-head">
          <div className="section-title">
            <span className="num mono">01</span>
            <h2>NỔI BẬT TUẦN NÀY</h2>
          </div>
          <div className="section-link">XEM TẤT CẢ →</div>
        </div>
        <FilmGrid films={FILMS} />
      </section>

      <section>
        <div className="section-head">
          <div className="section-title">
            <span className="num mono">02</span>
            <h2>KHÁM PHÁ THEO TRƯỜNG</h2>
          </div>
        </div>
        <div className="pills">
          {SCHOOLS.map((school) => (
            <SchoolPill key={school.id} school={school} />
          ))}
          <Link href="/schools" className="pill accent">
            + Xem tất cả trường
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
