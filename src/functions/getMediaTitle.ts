import type { MediaItem } from "../types/types";

export default function getMediaTitle(item: MediaItem): string {
  return item.title || item.name || "Untitled";
}
