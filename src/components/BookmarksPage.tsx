import { useContext } from "react";
import MediaGrid from "./MediaGrid";
import SearchBar from "./SearchBar";
import { AppContext } from "../contexts/AppContext";

export default function BookmarksPage() {
  const { storedMedia, saveStoredMedia } = useContext(AppContext);
  return (
    <>
      <div className="flex flex-col h-full w-full p-5 gap-8">
        <SearchBar placeholder="Search for bookmarked shows" />
        <div className="flex flex-col justify-center items-stretch gap-4 w-full">
          <span className="text-white text-2xl">Bookmarked Movies</span>
          <MediaGrid
            data={storedMedia.filter((media) => media.Type === "movie")}
            onSaveData={saveStoredMedia}
          />
        </div>
        <div className="flex flex-col justify-center items-stretch gap-4 w-full">
          <span className="text-white text-2xl">Bookmarked TV Series</span>
          <MediaGrid
            data={storedMedia.filter((media) => media.Type === "series")}
            onSaveData={saveStoredMedia}
          />
        </div>
      </div>
    </>
  );
}
