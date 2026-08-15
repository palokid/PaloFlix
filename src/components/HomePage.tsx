import { useContext, useState } from "react";
import MEDIA_COLLECTION from "../data/sample";
import MediaGrid from "./MediaGrid";
import SearchBar from "./SearchBar";
import { AppContext } from "../contexts/AppContext";
import type { MediaItem } from "../types/types";
import MediaDetails from "./MediaDetails";
import TrendingTrack from "./TrendingTrack";

export default function HomePage() {
  const { saveStoredMedia } = useContext(AppContext);
  const [currentMedia, setCurrentMedia] = useState<MediaItem | null>(null);

  return (
    <div className="flex flex-col flex-1 w-full">
      {currentMedia ? (
        <MediaDetails
          data={currentMedia}
          onClose={() => setCurrentMedia(null)}
          onSave={() => saveStoredMedia(currentMedia)}
        />
      ) : (
        <div className="flex flex-col gap-5 h-full w-full p-3">
          <SearchBar placeholder="Search for Movies or TV series" />
          <TrendingTrack onSelect={setCurrentMedia} />
          <div className="flex flex-col justify-center items-stretch gap-4 w-full h-full">
            <span className="text-white text-2xl">Recommended for you</span>
            <MediaGrid
              data={MEDIA_COLLECTION.feed}
              onSaveData={saveStoredMedia}
              onSelect={setCurrentMedia}
            />
          </div>
        </div>
      )}
    </div>
  );
}
