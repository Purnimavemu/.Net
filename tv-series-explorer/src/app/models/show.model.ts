export interface TvShowImage {
  medium: string;
  original: string;
}

export interface TvShowRating {
  average: number | null;
}

export interface TvShow {
  id: number;
  name: string;
  language: string | null;
  genres: string[];
  status: string | null;
  runtime: number | null;
  averageRuntime?: number | null;
  premiered: string | null;
  officialSite: string | null;
  rating: TvShowRating;
  image: TvShowImage | null;
  summary: string | null;
}

export interface TvSearchResult {
  score: number;
  show: TvShow;
}

export interface TvEpisode {
  id: number;
  name: string;
  season: number;
  number: number | null;
  airdate: string | null;
  runtime: number | null;
  image: TvShowImage | null;
  summary: string | null;
}
