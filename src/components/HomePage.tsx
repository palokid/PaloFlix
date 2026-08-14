import { useContext } from "react";
import MEDIA_COLLECTION from "../data/sample";
import useScroller from "../hooks/useScroller";
import MediaCard from "./MediaCard";
import MediaGrid from "./MediaGrid";
import SearchBar from "./SearchBar";
import { AppContext } from "../contexts/AppContext";

export default function HomePage() {
  const { storedMedia, saveStoredMedia } = useContext(AppContext);
  const { ref } = useScroller();
  return (
    <div className="flex flex-col h-full w-full p-5 gap-8">
      <SearchBar placeholder="Search for Movies or TV series" />
      <div className="flex flex-col justify-center items-start gap-4 w-full">
        <span className="text-white text-2xl">Trending</span>
        <div
          className="flex flex-row overflow-x-auto gap-5 w-full items-stretch p-3"
          ref={ref}
        >
          {MEDIA_COLLECTION.trending.map((item) => {
            if (storedMedia.find((value) => value.imdbID === item.imdbID)) {
              item.isBookmarked = true;
            }
            return (
              <MediaCard
                data={item}
                type="trending"
                key={item.imdbID}
                onClick={() => saveStoredMedia(item)}
              />
            );
          })}
        </div>
      </div>
      <div className="flex flex-col justify-center items-stretch gap-4 w-full h-full">
        <span className="text-white text-2xl">Recommended for you</span>
        <MediaGrid data={MEDIA_COLLECTION.feed} onSaveData={saveStoredMedia} />
      </div>
    </div>
  );
}
