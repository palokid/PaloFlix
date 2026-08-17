import { useContext, useState } from "react";
import MediaCard from "./MediaCard";
import { AppContext } from "../contexts/AppContext";
import type { MediaItem } from "../types/types";
import useFetchData from "../hooks/useFetchData";
import getTrendingDataUrl from "../functions/getTrendingDataUrl";
import LoadingWidget from "./LoadingWidget";
import useAutoScroller from "../hooks/useAutoScroller";
import ErrorWidget from "./ErrorWidget";

interface TrendingTrackProps {
  onSelect: (item: MediaItem) => void;
}

export default function TrendingTrack({ onSelect }: TrendingTrackProps) {
  const [page, setPage] = useState(1);
  const { data, isLoading, error } = useFetchData(
    getTrendingDataUrl(page),
    "multi",
  );
  const { storedMedia, saveStoredMedia } = useContext(AppContext);
  const { ref, setIsPaused } = useAutoScroller(isLoading);

  return (
    <div className="flex flex-col justify-center items-start gap-4 w-full max-h-fit">
      <span className="text-white text-2xl font-bold">Trending</span>
      {error ? (
        <ErrorWidget onRetry={() => setPage((value) => value + 1)} />
      ) : isLoading ? (
        <LoadingWidget />
      ) : (
        <div
          className="flex flex-row overflow-x-auto justify-start items-center gap-5 w-full p-3 rounded-2xl"
          onPointerEnter={() => setIsPaused(true)}
          onPointerLeave={() => setIsPaused(false)}
          onScrollEnd={() => setPage((value) => value + 1)}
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
