import type { MediaItem } from "../types/types";

export default function capitalize(item: MediaItem) {
  switch (item.media_type) {
    case "movie":
      return item.media_type[0].toUpperCase() + item.media_type.slice(1);

    case "tv":
      return item.media_type.toUpperCase();
  }
}
