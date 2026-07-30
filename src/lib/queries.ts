import { db } from "@/lib/db";
import type { Prisma } from "@prisma/client";
import type { Crew, Film, School } from "@/types";

const filmInclude = {
  director: { select: { name: true } },
  school: { select: { id: true, slug: true, name: true } },
  crew: { include: { _count: { select: { members: true } } } },
} satisfies Prisma.FilmInclude;

type FilmWithRelations = Prisma.FilmGetPayload<{ include: typeof filmInclude }>;

function mapFilm(film: FilmWithRelations): Film {
  return {
    id: film.id,
    slug: film.slug,
    title: film.title,
    synopsis: film.synopsis,
    durationSeconds: film.durationSeconds,
    genre: film.genre,
    releasedAt: film.releasedAt.toISOString(),
    viewCount: film.viewCount,
    thumbnailVariant: film.thumbnailVariant as Film["thumbnailVariant"],
    frameCode: film.frameCode,
    director: film.director.name,
    school: film.school ?? undefined,
    crew: film.crew
      ? { id: film.crew.id, slug: film.crew.slug, name: film.crew.name, memberCount: film.crew._count.members }
      : undefined,
  };
}

export async function getFilms(): Promise<Film[]> {
  const films = await db.film.findMany({
    where: { status: "PUBLISHED" },
    include: filmInclude,
    orderBy: { releasedAt: "desc" },
  });
  return films.map(mapFilm);
}

export async function getFeaturedFilm(): Promise<Film | null> {
  const film = await db.film.findFirst({
    where: { status: "PUBLISHED" },
    include: filmInclude,
    orderBy: { viewCount: "desc" },
  });
  return film ? mapFilm(film) : null;
}

export async function getFilmBySlug(slug: string): Promise<Film | null> {
  const film = await db.film.findUnique({ where: { slug }, include: filmInclude });
  return film ? mapFilm(film) : null;
}

export async function getFilmsBySchoolSlug(slug: string): Promise<Film[]> {
  const films = await db.film.findMany({
    where: { status: "PUBLISHED", school: { slug } },
    include: filmInclude,
    orderBy: { releasedAt: "desc" },
  });
  return films.map(mapFilm);
}

export async function getFilmsByDirectorUsername(username: string): Promise<Film[]> {
  const films = await db.film.findMany({
    where: { director: { username } },
    include: filmInclude,
    orderBy: { releasedAt: "desc" },
  });
  return films.map(mapFilm);
}

export async function getLeaderboard(): Promise<Film[]> {
  const films = await db.film.findMany({
    where: { status: "PUBLISHED" },
    include: filmInclude,
    orderBy: { viewCount: "desc" },
  });
  return films.map(mapFilm);
}

export async function getSchools(): Promise<School[]> {
  const schools = await db.school.findMany({ orderBy: { name: "asc" } });
  return schools.map(({ id, slug, name }) => ({ id, slug, name }));
}

export async function getSchoolBySlug(slug: string): Promise<School | null> {
  const school = await db.school.findUnique({ where: { slug } });
  return school ? { id: school.id, slug: school.slug, name: school.name } : null;
}

export async function getCrews(): Promise<Crew[]> {
  const crews = await db.crew.findMany({
    include: { _count: { select: { members: true } } },
    orderBy: { name: "asc" },
  });
  return crews.map((crew) => ({
    id: crew.id,
    slug: crew.slug,
    name: crew.name,
    memberCount: crew._count.members,
  }));
}

export async function getCrewBySlug(slug: string): Promise<Crew | null> {
  const crew = await db.crew.findUnique({
    where: { slug },
    include: { _count: { select: { members: true } } },
  });
  return crew ? { id: crew.id, slug: crew.slug, name: crew.name, memberCount: crew._count.members } : null;
}
