import type { MediaItem } from "../types/types";

type BackdropSize = "w300" | "w780" | "w1280" | "original";

export default function getBackdropUrl(
  data: MediaItem,
  size: BackdropSize = "w1280",
): string {
  if (!data.backdrop_path) {
    return "/images/backdrop-placeholder.png";
  }

  return `https://image.tmdb.org/t/p/${size}${data.backdrop_path}`;
}
