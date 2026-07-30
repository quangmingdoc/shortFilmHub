import { AppShell } from "@/components/layout/app-shell";
import { FilmGrid } from "@/components/film/film-grid";
import { FILMS } from "@/lib/mock-data";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  return (
    <AppShell>
      <section>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div className="avatar" style={{ width: 56, height: 56 }} />
          <div>
            <h2 style={{ margin: 0, fontSize: 20 }}>@{username}</h2>
            <p className="card-meta">Nhà làm phim sinh viên</p>
          </div>
        </div>
        <div className="section-head">
          <div className="section-title">
            <h2>PHIM ĐÃ NỘP</h2>
          </div>
        </div>
        <FilmGrid films={FILMS} />
      </section>
    </AppShell>
  );
}
