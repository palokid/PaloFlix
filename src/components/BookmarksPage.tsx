import { useContext, useState } from "react";
import MediaGrid from "./MediaGrid";
import SearchBar from "./SearchBar";
import MediaDetails from "./MediaDetails";
import type { MediaItem } from "../types/types";
import { AppContext } from "../contexts/AppContext";
import SearchWidget from "./SearchWidget";
import useSearchEngine from "../hooks/useSearchEngine";

export default function BookmarksPage() {
  const { storedMedia } = useContext(AppContext);
  const [currentMedia, setCurrentMedia] = useState<MediaItem | null>(null);
  const { query, onSearch, searchResult } = useSearchEngine(storedMedia);

  return (
    <>
      <div className="flex flex-col flex-1 w-full gap-8">
        {currentMedia ? (
          <MediaDetails
            data={currentMedia}
            onClose={() => setCurrentMedia(null)}
          />
        ) : (
          <div className="flex flex-col flex-1 w-full p-3 gap-8">
            <SearchBar
              placeholder="Search for bookmarked shows"
              onSearch={onSearch}
            />
            {query ? (
              <SearchWidget
                query={query}
                searchResult={searchResult}
                onSelect={setCurrentMedia}
              />
            ) : (
              <>
                <div className="flex flex-col justify-center items-stretch gap-4 w-full">
                  <span className="text-white text-2xl">Bookmarked Movies</span>
                  <MediaGrid
                    data={storedMedia.filter((media) => media.Type === "movie")}
                    onSelect={setCurrentMedia}
                  />
                </div>
                <div className="flex flex-col justify-center items-stretch gap-4 w-full">
                  <span className="text-white text-2xl">
                    Bookmarked TV Series
                  </span>
                  <MediaGrid
                    data={storedMedia.filter(
                      (media) => media.Type === "series",
                    )}
                    onSelect={setCurrentMedia}
                  />
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}
