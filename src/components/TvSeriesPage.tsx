import { useContext, useState } from "react";
import MEDIA_COLLECTION from "../data/sample";
import MediaGrid from "./MediaGrid";
import SearchBar from "./SearchBar";
import { AppContext } from "../contexts/AppContext";
import type { MediaItem } from "../types/types";
import MediaDetails from "./MediaDetails";

export default function TvSeriesPage() {
  const { saveStoredMedia } = useContext(AppContext);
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
            <SearchBar placeholder="Search for TV series" />
            <MediaGrid
              data={MEDIA_COLLECTION.feed.filter(
                (media) => media.Type === "series",
              )}
              onSaveData={saveStoredMedia}
              onSelect={setCurrentMedia}
            />
          </div>
        )}
      </div>
    </>
  );
}
