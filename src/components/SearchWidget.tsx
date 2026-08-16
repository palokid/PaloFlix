import useFetchData from "../hooks/useFetchData";
import type { MediaItem } from "../types/types";
import LoadingWidget from "./LoadingWidget";
import MediaGrid from "./MediaGrid";

interface SearchWidgetProps {
  type: "movie" | "tv" | "multi";
  query: string;
  queryUrl: string;
  onSelect: (item: MediaItem) => void;
}

export default function SearchWidget({
  type,
  query,
  queryUrl,
  onSelect,
}: SearchWidgetProps) {
  const { data, isLoading, error } = useFetchData(queryUrl, type);

  return (
    <div className="flex flex-col flex-1 w-full gap-5">
      {query ? (
        <span className="text-white text-2xl">
          Found {data.length} results for <q>{query}</q>
        </span>
      ) : null}
      {error ? (
        <></>
      ) : isLoading ? (
        <LoadingWidget />
      ) : (
        <MediaGrid data={data} onSelect={onSelect} />
      )}
    </div>
  );
}
