import { useContext, useState } from "react";
import MediaCard from "./MediaCard";
import { AppContext } from "../contexts/AppContext";
import useFetchData from "../hooks/useFetchData";
import getTrendingDataUrl from "../functions/getTrendingDataUrl";
import LoadingWidget from "./LoadingWidget";
import useAutoScroller from "../hooks/useAutoScroller";
import ErrorWidget from "./ErrorWidget";
import useTrackPager from "../hooks/useTrackPager";

export default function TrendingTrack() {
  const [page, setPage] = useState(1);
  const { data, isLoading, error } = useFetchData(
    getTrendingDataUrl(page),
    "multi",
  );
  const { storedMedia, saveStoredMedia } = useContext(AppContext);
  const { ref, setIsPaused } = useAutoScroller(isLoading);
  useTrackPager(ref, setPage);

  return (
    <div className="flex flex-col justify-stretch items-stretch gap-4 w-full">
      <span className="text-white text-2xl font-bold">Trending</span>
      {error ? (
        <ErrorWidget />
      ) : isLoading ? (
        <LoadingWidget />
      ) : (
        <div
          className="flex flex-row overflow-x-auto justify-start items-stretch gap-5 w-full p-4 rounded-2xl"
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
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
