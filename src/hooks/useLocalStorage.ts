import { useEffect, useState } from "react";
import type { MediaItem, Settings, Theme } from "../types/types";

export interface useLocalStorageReturns {
  storedMedia: MediaItem[];
  saveStoredMedia: (item: MediaItem) => void;
  settings: Settings;
  saveSettings: (theme?: Theme, profile_picture?: string) => void;
}

export default function useLocalStorage() {
  const data = localStorage.getItem("bookmarkedMedia");
  const storedSettings = localStorage.getItem("settings");
  const [storedMedia, setStoredMedia] = useState<MediaItem[]>(
    data ? JSON.parse(data) : [],
  );
  const [settings, setSettings] = useState<Settings>(
    storedSettings
      ? JSON.parse(storedSettings)
      : {
          theme: "theme-berserk",
          profile_picture: "/user-logo.png",
        },
  );
  useEffect(() => {
    localStorage.setItem("bookmarkedMedia", JSON.stringify(storedMedia));
  }, [storedMedia]);

  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    document.documentElement.className = settings.theme;
  }, [settings.theme]);

  function saveStoredMedia(media: MediaItem) {
    if (media.is_bookmarked) {
      media.is_bookmarked = false;
      setStoredMedia((items) => items.filter((item) => item.id != media.id));
    } else {
      media.is_bookmarked = true;
      setStoredMedia((items) => [...items, media]);
    }
  }

  function saveSettings(theme?: Theme, profile_picture?: string) {
    setSettings((prev) => ({
      ...prev,
      ...(theme && { theme }),
      ...(profile_picture && { profile_picture }),
    }));
  }

  return { storedMedia, saveStoredMedia, settings, saveSettings };
}
