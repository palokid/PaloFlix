import { useContext } from "react";
import MEDIA_COLLECTION from "../data/sample";
import MediaGrid from "./MediaGrid";
import SearchBar from "./SearchBar";
import { AppContext } from "../contexts/AppContext";

export default function TvSeriesPage() {
  const { saveStoredMedia } = useContext(AppContext);
  return (
    <>
      <div className="flex flex-col h-full w-full p-5 gap-8">
        <SearchBar placeholder="Search for TV series" />
        <MediaGrid
          data={MEDIA_COLLECTION.feed.filter(
            (media) => media.Type === "series",
          )}
          onSaveData={saveStoredMedia}
        />
      </div>
    </>
  );
}
