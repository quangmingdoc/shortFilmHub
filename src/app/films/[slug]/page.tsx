import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { formatDuration, formatViewCount } from "@/lib/utils";
import { FILMS } from "@/lib/mock-data";

export default async function FilmDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const film = FILMS.find((f) => f.slug === slug);
  if (!film) notFound();

  return (
    <AppShell>
      <section>
        <div className="eyebrow">{film.genre.toUpperCase()}</div>
        <h1 className="display" style={{ fontSize: 42, margin: "0 0 8px" }}>
          {film.title.toUpperCase()}
        </h1>
        <p className="hero-meta">
          Đạo diễn {film.director} · {formatDuration(film.durationSeconds)} ·{" "}
          {formatViewCount(film.viewCount)} lượt xem
        </p>
        <div
          className="thumb"
          style={{
            height: 360,
            marginBottom: 20,
            background: `linear-gradient(135deg,var(--shadow-thumb-${film.thumbnailVariant}))`,
          }}
        >
          <div className="frame-tick">{film.frameCode}</div>
          <div className="dur">{formatDuration(film.durationSeconds)}</div>
        </div>
        <p>{film.synopsis}</p>
      </section>
    </AppShell>
  );
}
