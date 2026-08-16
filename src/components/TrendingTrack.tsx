import { useContext } from "react";
import MEDIA_COLLECTION from "../data/sample";
import useScroller from "../hooks/useScroller";
import MediaCard from "./MediaCard";
import { AppContext } from "../contexts/AppContext";
import type { MediaItem } from "../types/types";

interface TrendingTrackProps {
  onSelect: (item: MediaItem) => void;
}

export default function TrendingTrack({ onSelect }: TrendingTrackProps) {
  const { storedMedia, saveStoredMedia } = useContext(AppContext);
  const { ref, setIsPaused } = useScroller();

  return (
    <div className="flex flex-col justify-center items-start gap-4 w-full">
      <span className="text-white text-2xl">Trending</span>
      <div
        className="flex flex-row overflow-x-auto gap-5 w-full items-stretch p-3 rounded-2xl"
        onPointerEnter={() => setIsPaused(true)}
        onPointerLeave={() => setIsPaused(false)}
        ref={ref}
      >
        {MEDIA_COLLECTION.trending.map((item) => {
          if (storedMedia.find((value) => value.imdbID === item.imdbID)) {
            item.isBookmarked = true;
          }
          return (
            <MediaCard
              data={item}
              type="trending"
              key={item.imdbID}
              onSave={() => saveStoredMedia(item)}
              onSelect={() => onSelect(item)}
            />
          );
        })}
      </div>
    </div>
  );
}
