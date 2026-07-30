import Link from "next/link";
import { Film } from "@/types";
import { formatDuration } from "@/lib/utils";

export function FilmHero({ film }: { film: Film }) {
  return (
    <div className="hero">
      <div className="hero-frame-code mono">A004 · 0512FT</div>
      <div className="hero-frame-code-r mono">24 FPS</div>
      <div className="hero-content">
        <div className="eyebrow">
          PHIM TỐT NGHIỆP — {film.school?.name.toUpperCase() ?? "ĐỘC LẬP"}
        </div>
        <h1 className="display">{film.title.toUpperCase()}</h1>
        <div className="hero-meta">
          Đạo diễn {film.director} · {formatDuration(film.durationSeconds)} · {film.genre}
        </div>
        <div className="hero-actions">
          <Link href={`/films/${film.slug}`} className="btn-play">
            ▶ Xem ngay
          </Link>
          <button className="btn-ghost">+ Thêm vào playlist</button>
        </div>
      </div>
    </div>
  );
}
