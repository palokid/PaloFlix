export interface OMDbRating {
  Source: string;
  Value: string;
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
  popularity: number;

  // Movie specific fields
  title?: string;
  release_date?: string;

  // TV specific fields
  name?: string;
  first_air_date?: string;

  is_bookmarked?: boolean;
}
export interface MediaCollection {
  trending: MediaItem[];
  feed: MediaItem[];
}

export interface TrendingResponse {
  page: number;
  results: MediaItem[];
  total_pages: number;
  total_results: number;
}

export type Page = "home" | "movies" | "tv-series" | "bookmarks";
