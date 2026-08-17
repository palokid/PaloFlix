import getQueryUrl from "../functions/getQueryUrl";
import useFetchData from "../hooks/useFetchData";
import useInfinitePagination from "../hooks/useInfinitePagination";
import type { MediaItem } from "../types/types";
import ErrorWidget from "./ErrorWidget";
import LoadingWidget from "./LoadingWidget";
import MediaGrid from "./MediaGrid";

interface SearchWidgetProps {
  type: "movie" | "tv" | "multi";
  query: string;
  onSelect: (item: MediaItem) => void;
}

export default function SearchWidget({
  type,
  query,
  onSelect,
}: SearchWidgetProps) {
  const { page, setPage } = useInfinitePagination(1);
  const { data, isLoading, error } = useFetchData(
    getQueryUrl(query, type, page),
    type,
  );

  return (
    <div className="flex flex-col flex-1 w-full gap-5">
      {query ? (
        <span className="text-white text-2xl">
          {data.length ? (
            <>
              Found {data.length} results for <q>{query}</q>
            </>
          ) : (
            <>
              No results found for <q>{query}</q>
            </>
          )}
        </span>
      ) : null}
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
