import { useContext, useState } from "react";
import MediaGrid from "./MediaGrid";
import SearchBar from "./SearchBar";
import MediaDetails from "./MediaDetails";
import type { MediaItem } from "../types/types";
import { AppContext } from "../contexts/AppContext";
import useInputHandler from "../hooks/useInputHandler";
import useFilter from "../hooks/useFilter";

export default function BookmarksPage() {
  const [query, setQuery] = useInputHandler();
  const [currentMedia, setCurrentMedia] = useState<MediaItem | null>(null);
  const { storedMedia } = useContext(AppContext);
  const data = useFilter(storedMedia, query);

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
              query={query}
              placeholder="Search for bookmarked shows"
              onSearch={(value: string) => setQuery(value)}
            />
            <div className="flex flex-col justify-center items-stretch gap-4 w-full">
              <span className="text-white text-2xl font-bold">
                Bookmarked Movies
              </span>
              <MediaGrid
                data={data.filter((media) => media.media_type === "movie")}
                onSelect={(item: MediaItem) => setCurrentMedia(item)}
              />
            </div>
            <div className="flex flex-col justify-center items-stretch gap-4 w-full">
              <span className="text-white text-2xl font-bold">
                Bookmarked TV Series
              </span>
              <MediaGrid
                data={data.filter((media) => media.media_type === "tv")}
                onSelect={(item: MediaItem) => setCurrentMedia(item)}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
