import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { FilmGrid } from "@/components/film/film-grid";
import { getSchoolBySlug, getFilmsBySchoolSlug } from "@/lib/queries";

export default async function SchoolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const school = await getSchoolBySlug(slug);
  if (!school) notFound();

  const films = await getFilmsBySchoolSlug(slug);

  return (
    <AppShell>
      <section>
        <div className="section-head">
          <div className="section-title">
            <h2>{school.name}</h2>
          </div>
        </div>
        {films.length > 0 ? (
          <FilmGrid films={films} />
        ) : (
          <p className="card-meta">Chưa có phim nào được nộp từ trường này.</p>
        )}
      </section>
    </AppShell>
  );
}
