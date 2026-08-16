import { useContext } from "react";
import useScroller from "../hooks/useScroller";
import MediaCard from "./MediaCard";
import { AppContext } from "../contexts/AppContext";
import type { MediaItem } from "../types/types";
import useFetchData from "../hooks/useFetchData";
import getTrendingDataUrl from "../functions/getTrendingDataUrl";
import LoadingWidget from "./LoadingWidget";

interface TrendingTrackProps {
  onSelect: (item: MediaItem) => void;
}

export default function TrendingTrack({ onSelect }: TrendingTrackProps) {
  const { data, isLoading, error } = useFetchData(
    getTrendingDataUrl(1),
    "multi",
  );
  const { storedMedia, saveStoredMedia } = useContext(AppContext);
  const { ref, setIsPaused } = useScroller();

  return (
    <div className="flex flex-col justify-center items-start gap-4 w-full flex-1">
      <span className="text-white text-2xl font-bold">Trending</span>
      {error ? (
        <></>
      ) : isLoading ? (
        <LoadingWidget />
      ) : (
        <div
          className="flex flex-row overflow-x-auto gap-5 w-full items-stretch p-3 rounded-2xl"
          onPointerEnter={() => setIsPaused(true)}
          onPointerLeave={() => setIsPaused(false)}
          ref={ref}
        >
          {data.map((item) => {
            if (storedMedia.find((value) => value.id === item.id)) {
              item.is_bookmarked = true;
            }
            return (
              <MediaCard
                data={item}
                type="trending"
                key={item.id}
                onSave={() => saveStoredMedia(item)}
                onSelect={() => onSelect(item)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
