import { useEffect, useState } from "react";
import type { MediaItem } from "../types/types";

export interface useLocalStorageReturns {
  storedMedia: MediaItem[];
  saveStoredMedia: (item: MediaItem) => void;
}

export default function useLocalStorage() {
  const data = localStorage.getItem("bookmarkedMedia");
  const [storedMedia, setStoredMedia] = useState<MediaItem[]>(
    data ? JSON.parse(data) : [],
  );

  useEffect(() => {
    localStorage.setItem("bookmarkedMedia", JSON.stringify(storedMedia));
  }, [storedMedia]);

  function saveStoredMedia(media: MediaItem) {
    if (media.is_bookmarked) {
      media.is_bookmarked = false;
      setStoredMedia((items) => items.filter((item) => item.id != media.id));
    } else {
      media.is_bookmarked = true;
      setStoredMedia((items) => [...items, media]);
    }
  }

  return { storedMedia, saveStoredMedia };
}
