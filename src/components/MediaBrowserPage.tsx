import { useState } from "react";
import MediaGrid from "./MediaGrid";
import SearchBar from "./SearchBar";
import type { MediaItem } from "../types/types";
import MediaDetails from "./MediaDetails";
import SearchWidget from "./SearchWidget";
import getTrendingMediaUrl from "../functions/getTrendingMediaUrl";
import useFetchData from "../hooks/useFetchData";
import LoadingWidget from "./LoadingWidget";
import useInputHandler from "../hooks/useInputHandler";
import getQueryUrl from "../functions/getQueryUrl";

interface MediaBrowserProps {
  type: "movie" | "tv";
  placeholder: string;
}

export default function MediaBrowserPage({
  type,
  placeholder,
}: MediaBrowserProps) {
  const [url, setUrl] = useState(getTrendingMediaUrl(type));
  const [query, setQuery] = useInputHandler();
  const { data, isLoading, error } = useFetchData(url, type);
  const [currentMedia, setCurrentMedia] = useState<MediaItem | null>(null);

  return (
    <div className="flex flex-col flex-1 w-full gap-8">
      {currentMedia ? (
        <MediaDetails
          data={currentMedia}
          onClose={() => setCurrentMedia(null)}
        />
      ) : (
        <div className="flex flex-col flex-1 w-full p-3 gap-8">
          <SearchBar
            placeholder={placeholder}
            onSearch={(value: string) => setQuery(value)}
          />
          {query ? (
            <SearchWidget
              type={type}
              query={query}
              queryUrl={getQueryUrl(query, type)}
              onSelect={(item: MediaItem) => setCurrentMedia(item)}
            />
          ) : error ? (
            <></>
          ) : isLoading ? (
            <LoadingWidget />
          ) : (
            <MediaGrid
              data={data}
              onSelect={(item: MediaItem) => setCurrentMedia(item)}
            />
          )}
        </div>
      )}
    </div>
  );
}
