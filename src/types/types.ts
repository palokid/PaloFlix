export interface OMDbRating {
  Source: string;
  Value: string;
}

export interface MediaItem {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: OMDbRating[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: "movie" | "series";
  isBookmarked?: boolean;
}

export interface MediaCollection {
  trending: MediaItem[];
  feed: MediaItem[];
}

export type Page = "home" | "movies" | "tv-series" | "bookmarks";
