import { useContext, useState } from "react";
import MediaGrid from "./MediaGrid";
import SearchBar from "./SearchBar";
import { AppContext } from "../contexts/AppContext";
import MediaDetails from "./MediaDetails";
import type { MediaItem } from "../types/types";

export default function BookmarksPage() {
  const { storedMedia, saveStoredMedia } = useContext(AppContext);
  const [currentMedia, setCurrentMedia] = useState<MediaItem | null>(null);

  return (
    <>
      <div className="flex flex-col flex-1 w-full gap-8">
        {currentMedia ? (
          <MediaDetails
            data={currentMedia}
            onClose={() => setCurrentMedia(null)}
            onSave={() => saveStoredMedia(currentMedia)}
          />
        ) : (
          <div className="flex flex-col flex-1 w-full p-3 gap-8">
            <SearchBar placeholder="Search for bookmarked shows" />
            <div className="flex flex-col justify-center items-stretch gap-4 w-full">
              <span className="text-white text-2xl">Bookmarked Movies</span>
              <MediaGrid
                data={storedMedia.filter((media) => media.Type === "movie")}
                onSaveData={saveStoredMedia}
                onSelect={setCurrentMedia}
              />
            </div>
            <div className="flex flex-col justify-center items-stretch gap-4 w-full">
              <span className="text-white text-2xl">Bookmarked TV Series</span>
              <MediaGrid
                data={storedMedia.filter((media) => media.Type === "series")}
                onSaveData={saveStoredMedia}
                onSelect={setCurrentMedia}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
