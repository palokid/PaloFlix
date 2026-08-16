import type { MediaItem } from "../types/types";

export default function fetchData(data: MediaItem[], query: string) {
  return query
    ? data.filter((item) => item.Title.toLowerCase().includes(query.trim()))
    : [];
}
