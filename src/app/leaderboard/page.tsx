import { AppShell } from "@/components/layout/app-shell";
import { formatViewCount } from "@/lib/utils";
import { FILMS } from "@/lib/mock-data";

export default function LeaderboardPage() {
  const ranked = [...FILMS].sort((a, b) => b.viewCount - a.viewCount);

  return (
    <AppShell>
      <section>
        <div className="section-head">
          <div className="section-title">
            <span className="num mono">01</span>
            <h2>BẢNG XẾP HẠNG TUẦN</h2>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
          {ranked.map((film, i) => (
            <div
              key={film.id}
              className="card"
              style={{ display: "flex", alignItems: "center", gap: 16, padding: 12 }}
            >
              <span className="mono" style={{ color: "var(--amber)", width: 24 }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div style={{ flex: 1 }}>
                <div className="card-title">{film.title}</div>
                <div className="card-meta">{film.school?.name ?? film.director}</div>
              </div>
              <div className="card-meta mono">{formatViewCount(film.viewCount)} lượt xem</div>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
