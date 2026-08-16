import { useState } from "react";
import SearchBar from "./SearchBar";
import type { MediaItem } from "../types/types";
import MediaDetails from "./MediaDetails";
import TrendingTrack from "./TrendingTrack";
import FeedTrack from "./FeedTrack";
import SearchWidget from "./SearchWidget";
import useInputHandler from "../hooks/useInputHandler";
import getQueryUrl from "../functions/getQueryUrl";

export default function HomePage() {
  const [query, setQuery] = useInputHandler();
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
            query={query}
            placeholder="Search for Movies or TV series"
            onSearch={(value: string) => setQuery(value)}
          />
          {query ? (
            <SearchWidget
              type={"multi"}
              query={query}
              queryUrl={getQueryUrl(query, "multi")}
              onSelect={(item: MediaItem) => setCurrentMedia(item)}
            />
          ) : (
            <>
              <TrendingTrack
                onSelect={(item: MediaItem) => setCurrentMedia(item)}
              />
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
