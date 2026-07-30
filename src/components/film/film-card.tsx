import Link from "next/link";
import { Film } from "@/types";
import { formatDuration, formatViewCount } from "@/lib/utils";

export function FilmCard({ film }: { film: Film }) {
  return (
    <Link href={`/films/${film.slug}`} className="card">
      <div
        className="thumb"
        style={{ background: `linear-gradient(135deg,var(--shadow-thumb-${film.thumbnailVariant}))` }}
      >
        <div className="frame-tick">{film.frameCode}</div>
        <div className="dur">{formatDuration(film.durationSeconds)}</div>
      </div>
      <div className="card-body">
        <div className="card-title">{film.title}</div>
        <div className="card-meta">
          {film.school?.name ?? film.director} · {formatViewCount(film.viewCount)} lượt xem
        </div>
      </div>
    </Link>
  );
}
