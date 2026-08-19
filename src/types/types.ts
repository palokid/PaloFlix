export interface Genre {
  id: number;
  name: string;
}

export interface MediaItem {
  id: number;
  media_type: "movie" | "tv";
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  genres: Genre[];
  popularity: number;

  // Movie specific fields
  title?: string;
  release_date?: string;

  // TV specific fields
  name?: string;
  first_air_date?: string;

  is_bookmarked?: boolean;
}

export interface TrendingResponse {
  page: number;
  results: MediaItem[];
  total_pages: number;
  total_results: number;
}

export type Page = "home" | "movies" | "tv-series" | "bookmarks";

export const themes = [
  "theme-mocha",
  "theme-berserk",
  "theme-rem",
  "theme-tokyo-night",
  "theme-dracula",
  "theme-cyberpunk",
  "theme-emerald",
  "theme-kanagawa",
  "theme-nord",
] as const;
export type Theme = (typeof themes)[number];
export interface ThemeColors {
  primary: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  border: string;
}

export interface Settings {
  theme: Theme;
  profile_picture: string;
}
