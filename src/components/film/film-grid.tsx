import { Film } from "@/types";
import { FilmCard } from "./film-card";

export function FilmGrid({ films }: { films: Film[] }) {
  return (
    <div className="grid4">
      {films.map((film) => (
        <FilmCard key={film.id} film={film} />
      ))}
    </div>
  );
}
