import { useContext } from "react";
import useFetchData from "../hooks/useFetchData";
import { AppContext } from "../contexts/AppContext";
import LoadingWidget from "./LoadingWidget";
import useAutoScroller from "../hooks/useAutoScroller";
import MediaCard from "./MediaCard";
import type { MediaItem } from "../types/types";
import getRecommendationsUrl from "../functions/getRecommendationsUrl";
import ErrorWidget from "./ErrorWidget";
import useInfinitePagination from "../hooks/useInfinitePagination";

interface MediaRecommendationsProps {
  currentMedia: MediaItem;
  onSelect: (item: MediaItem) => void;
}

export default function MediaRecommendations({
  currentMedia,
  onSelect,
}: MediaRecommendationsProps) {
  const { page, setPage } = useInfinitePagination(1);
  const { data, isLoading, error } = useFetchData(
    getRecommendationsUrl(currentMedia.media_type, currentMedia.id, page),
    currentMedia.media_type,
  );
  const { ref, setIsPaused } = useAutoScroller(isLoading);
  const { storedMedia, saveStoredMedia } = useContext(AppContext);

  return (
    <div className="flex flex-col justify-center items-start gap-4 w-full max-h-fit">
      <span className="text-2xl text-white font-bold">Similar content</span>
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
