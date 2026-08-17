import { Activity, useState } from "react";
import MediaGrid from "./MediaGrid";
import SearchBar from "./SearchBar";
import type { MediaItem } from "../types/types";
import MediaDetails from "./MediaDetails";
import SearchWidget from "./SearchWidget";
import getTrendingMediaUrl from "../functions/getTrendingMediaUrl";
import useFetchData from "../hooks/useFetchData";
import LoadingWidget from "./LoadingWidget";
import useInputHandler from "../hooks/useInputHandler";
import useInfinitePagination from "../hooks/useInfinitePagination";
import ErrorWidget from "./ErrorWidget";

interface MediaBrowserProps {
  type: "movie" | "tv";
  placeholder: string;
}

export default function MediaBrowserPage({
  type,
  placeholder,
}: MediaBrowserProps) {
  const [query, setQuery] = useInputHandler();
  const [currentMedia, setCurrentMedia] = useState<MediaItem | null>(null);
  const { page, setPage } = useInfinitePagination(1);
  const { data, isLoading, error } = useFetchData(
    getTrendingMediaUrl(type, page),
    type,
  );

  return (
    <div className="flex flex-col flex-1 w-full gap-8">
      {currentMedia && (
        <MediaDetails
          data={currentMedia}
          onClose={() => setCurrentMedia(null)}
        />
      )}
      <Activity mode={currentMedia ? "hidden" : "visible"}>
        <div className="flex flex-col flex-1 w-full p-3 gap-8">
          <SearchBar
            query={query}
            placeholder={placeholder}
            onSearch={(value: string) => setQuery(value)}
          />
          <Activity mode={query ? "visible" : "hidden"}>
            <SearchWidget
              type={type}
              query={query}
              onSelect={(item: MediaItem) => setCurrentMedia(item)}
            />
          </Activity>

          {error ? (
            <ErrorWidget onRetry={() => setPage((value) => value + 1)} />
          ) : isLoading ? (
            <LoadingWidget />
          ) : (
            <MediaGrid
              data={data}
              onSelect={(item: MediaItem) => setCurrentMedia(item)}
            />
          )}
        </div>
      </Activity>
    </div>
  );
}
