import getQueryUrl from "../functions/getQueryUrl";
import useFetchData from "../hooks/useFetchData";
import useInfinitePagination from "../hooks/useInfinitePagination";
import ErrorWidget from "./ErrorWidget";
import LoadingWidget from "./LoadingWidget";
import MediaGrid from "./MediaGrid";

interface SearchWidgetProps {
  type: "movie" | "tv" | "multi";
  query: string;
}

export default function SearchWidget({ type, query }: SearchWidgetProps) {
  const { page } = useInfinitePagination(1);
  const { data, isLoading, error } = useFetchData(
    getQueryUrl(query, type, page),
    type,
  );

  return (
    <div className="flex flex-col flex-1 w-full gap-5">
      {query ? (
        <span className="text-app-text text-2xl">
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
        <ErrorWidget />
      ) : isLoading ? (
        <LoadingWidget />
      ) : (
        <MediaGrid data={data} />
      )}
    </div>
  );
}
