import { useContext, useEffect, useState } from "react";
import useFetchData from "../hooks/useFetchData";
import { AppContext } from "../contexts/AppContext";
import LoadingWidget from "./LoadingWidget";
import useAutoScroller from "../hooks/useAutoScroller";
import MediaCard from "./MediaCard";
import getRecommendationsUrl from "../functions/getRecommendationsUrl";
import ErrorWidget from "./ErrorWidget";
import useTrackPager from "../hooks/useTrackPager";

interface MediaRecommendationsProps {
  type: "movie" | "tv";
  id: string;
}

export default function MediaRecommendations({
  type,
  id,
}: MediaRecommendationsProps) {
  const [page, setPage] = useState(1);
  useEffect(() => {
    function onReset() {
      setPage(1);
    }
    onReset();
  }, [id, type]);

  const { data, isLoading, error } = useFetchData(
    getRecommendationsUrl(type, id, page),
    type,
  );
  const { ref, setIsPaused } = useAutoScroller(isLoading);
  const { storedMedia, saveStoredMedia } = useContext(AppContext);
  useTrackPager(ref, setPage);

  return (
    <div className="flex flex-col justify-center items-start gap-4 w-full max-h-fit">
      <span className="text-2xl text-white font-bold">Similar content</span>
      {error ? (
        <ErrorWidget />
      ) : isLoading ? (
        <LoadingWidget />
      ) : (
        <div
          className="flex flex-row overflow-x-auto justify-start items-center gap-5 w-full p-3 rounded-2xl"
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
                type="recommendation"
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
