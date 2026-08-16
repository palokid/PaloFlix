import type { MediaItem } from "../types/types";

const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export default function getPosterUrl(item: MediaItem): string {
  if (!item.poster_path) return "/placeholder-poster.png";
  return `${TMDB_IMAGE_BASE_URL}${item.poster_path}`;
}
