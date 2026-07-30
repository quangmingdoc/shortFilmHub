import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { FilmHero } from "@/components/film/film-hero";
import { FilmGrid } from "@/components/film/film-grid";
import { SchoolPill } from "@/components/school/school-pill";
import { getFeaturedFilm, getFilms, getSchools } from "@/lib/queries";

export default async function DiscoverPage() {
  const [featuredFilm, films, schools] = await Promise.all([
    getFeaturedFilm(),
    getFilms(),
    getSchools(),
  ]);

  return (
    <AppShell>
      {featuredFilm && <FilmHero film={featuredFilm} />}

      <section>
        <div className="section-head">
          <div className="section-title">
            <span className="num mono">01</span>
            <h2>NỔI BẬT TUẦN NÀY</h2>
          </div>
          <div className="section-link">XEM TẤT CẢ →</div>
        </div>
        <FilmGrid films={films} />
      </section>

      <section>
        <div className="section-head">
          <div className="section-title">
            <span className="num mono">02</span>
            <h2>KHÁM PHÁ THEO TRƯỜNG</h2>
          </div>
        </div>
        <div className="pills">
          {schools.map((school) => (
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
