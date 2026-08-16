import getMediaTitle from "../functions/getMediaTitle";
import type { MediaItem } from "../types/types";

export default function useFilter(
  data: MediaItem[],
  query: string,
): MediaItem[] {
  if (!query) return data;
  return data.filter((item) =>
    getMediaTitle(item).toLowerCase().includes(query.trim().toLowerCase()),
  );
}
