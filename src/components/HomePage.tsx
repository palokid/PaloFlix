import { useState } from "react";
import MEDIA_COLLECTION from "../data/sample";
import SearchBar from "./SearchBar";
import type { MediaItem } from "../types/types";
import MediaDetails from "./MediaDetails";
import TrendingTrack from "./TrendingTrack";
import useSearchEngine from "../hooks/useSearchEngine";
import FeedTrack from "./FeedTrack";
import SearchWidget from "./SearchWidget";

export default function HomePage() {
  const { query, onSearch, searchResult } = useSearchEngine([
    ...MEDIA_COLLECTION.feed,
    ...MEDIA_COLLECTION.trending,
  ]);
  const [currentMedia, setCurrentMedia] = useState<MediaItem | null>(null);

  return (
    <div className="flex flex-col flex-1 w-full">
      {currentMedia ? (
        <MediaDetails
          data={currentMedia}
          onClose={() => setCurrentMedia(null)}
        />
      ) : (
        <div className="flex flex-col gap-5 flex-1 w-full p-3">
          <SearchBar
            placeholder="Search for Movies or TV series"
            onSearch={onSearch}
          />
          {query ? (
            <SearchWidget
              query={query}
              searchResult={searchResult}
              onSelect={(item: MediaItem) => setCurrentMedia(item)}
            />
          ) : (
            <>
              <TrendingTrack onSelect={setCurrentMedia} />
              <FeedTrack
                onSelect={(item: MediaItem) => setCurrentMedia(item)}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
}
