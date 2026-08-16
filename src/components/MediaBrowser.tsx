import { useState } from "react";
import MEDIA_COLLECTION from "../data/sample";
import MediaGrid from "./MediaGrid";
import SearchBar from "./SearchBar";
import type { MediaItem } from "../types/types";
import MediaDetails from "./MediaDetails";
import useSearchEngine from "../hooks/useSearchEngine";
import SearchWidget from "./SearchWidget";

interface MediaBrowserProps {
  type: "movie" | "series";
  placeholder: string;
}

export default function MediaBrowser({ type, placeholder }: MediaBrowserProps) {
  const data = [...MEDIA_COLLECTION.feed, ...MEDIA_COLLECTION.trending];
  const [currentMedia, setCurrentMedia] = useState<MediaItem | null>(null);
  const { query, onSearch, searchResult } = useSearchEngine(data);

  return (
    <div className="flex flex-col flex-1 w-full gap-8">
      {currentMedia ? (
        <MediaDetails
          data={currentMedia}
          onClose={() => setCurrentMedia(null)}
        />
      ) : (
        <div className="flex flex-col flex-1 w-full p-3 gap-8">
          <SearchBar placeholder={placeholder} onSearch={onSearch} />
          {query ? (
            <SearchWidget
              query={query}
              searchResult={searchResult}
              onSelect={setCurrentMedia}
            />
          ) : (
            <MediaGrid
              data={[
                ...MEDIA_COLLECTION.feed,
                ...MEDIA_COLLECTION.trending,
              ].filter((media) => media.Type === type)}
              onSelect={setCurrentMedia}
            />
          )}
        </div>
      )}
    </div>
  );
}
