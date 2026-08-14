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
    if (media.isBookmarked) {
      media.isBookmarked = false;
      setStoredMedia(storedMedia.filter((item) => item.imdbID != media.imdbID));
    } else {
      media.isBookmarked = true;
      setStoredMedia([...storedMedia, media]);
    }
  }

  return { storedMedia, saveStoredMedia };
}
