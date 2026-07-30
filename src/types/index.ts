export type School = {
  id: string;
  slug: string;
  name: string;
};

export type Crew = {
  id: string;
  slug: string;
  name: string;
  memberCount: number;
};

export type Film = {
  id: string;
  slug: string;
  title: string;
  synopsis: string;
  durationSeconds: number;
  genre: string;
  releasedAt: string;
  viewCount: number;
  thumbnailVariant: 1 | 2 | 3 | 4 | 5;
  frameCode: string;
  director: string;
  school?: School;
  crew?: Crew;
};
