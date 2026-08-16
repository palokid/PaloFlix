import type { MediaItem } from "../types/types";

export default function getYear(item: MediaItem) {
  switch (item.media_type) {
    case "movie":
      return item.release_date ? item.release_date.split("-")[0] : "";
    case "tv":
      return item.first_air_date ? item.first_air_date.split("-")[0] : "";
  }
}
