import MediaGrid from "./MediaGrid";
import type { MediaItem } from "../types/types";
import useFetchData from "../hooks/useFetchData";
import getTrendingDataUrl from "../functions/getTrendingDataUrl";
import LoadingWidget from "./LoadingWidget";
import useInfinitePagination from "../hooks/useInfinitePagination";
import ErrorWidget from "./ErrorWidget";

interface FeedTrackProps {
  onSelect: (item: MediaItem) => void;
}

export default function FeedTrack({ onSelect }: FeedTrackProps) {
  const { page, setPage } = useInfinitePagination(2);
  const { data, isLoading, error } = useFetchData(
    getTrendingDataUrl(page),
    "multi",
  );

  return (
    <div className="flex flex-col justify-center items-stretch gap-5 w-full">
      <span className="text-white text-2xl font-bold">Recommended for you</span>
      {error ? (
        <ErrorWidget onRetry={() => setPage((value) => value + 1)} />
      ) : isLoading ? (
        <LoadingWidget />
      ) : (
        <MediaGrid data={data} onSelect={onSelect} />
      )}
    </div>
  );
}
