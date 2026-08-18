import MediaGrid from "./MediaGrid";
import useFetchData from "../hooks/useFetchData";
import getTrendingDataUrl from "../functions/getTrendingDataUrl";
import LoadingWidget from "./LoadingWidget";
import useInfinitePagination from "../hooks/useInfinitePagination";
import ErrorWidget from "./ErrorWidget";

export default function FeedTrack() {
  const { page } = useInfinitePagination(2);
  const { data, isLoading, error } = useFetchData(
    getTrendingDataUrl(page),
    "multi",
  );

  return (
    <div className="flex flex-col justify-center items-stretch gap-5 w-full">
      <span className="text-white text-2xl font-bold">Recommended for you</span>
      {error ? (
        <ErrorWidget />
      ) : isLoading ? (
        <LoadingWidget />
      ) : (
        <MediaGrid data={data} />
      )}
    </div>
  );
}
