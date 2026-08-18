import MediaGrid from "../components/MediaGrid";
import SearchBar from "../components/SearchBar";
import SearchWidget from "../components/SearchWidget";
import getTrendingMediaUrl from "../functions/getTrendingMediaUrl";
import useFetchData from "../hooks/useFetchData";
import LoadingWidget from "../components/LoadingWidget";
import useInfinitePagination from "../hooks/useInfinitePagination";
import ErrorWidget from "../components/ErrorWidget";
import useSearchHandler from "../hooks/useSearchHandler";

interface MediaBrowserProps {
  type: "movie" | "tv";
  placeholder: string;
}

export default function MediaBrowserPage({
  type,
  placeholder,
}: MediaBrowserProps) {
  const { query, setQuery } = useSearchHandler();
  const { page } = useInfinitePagination(1);
  const { data, isLoading, error } = useFetchData(
    getTrendingMediaUrl(type, page),
    type,
  );

  return (
    <div className="flex flex-col flex-1 w-full gap-8">
      <div className="flex flex-col flex-1 w-full p-3 gap-8">
        <SearchBar
          query={query}
          placeholder={placeholder}
          onSearch={setQuery}
        />
        {query && <SearchWidget type={type} query={query} />}

        {error ? (
          <ErrorWidget />
        ) : isLoading ? (
          <LoadingWidget />
        ) : (
          <MediaGrid data={data} />
        )}
      </div>
    </div>
  );
}
