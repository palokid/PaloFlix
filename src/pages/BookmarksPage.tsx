import { useContext } from "react";
import MediaGrid from "../components/MediaGrid";
import SearchBar from "../components/SearchBar";
import { AppContext } from "../contexts/AppContext";
import useFilter from "../hooks/useFilter";
import useSearchHandler from "../hooks/useSearchHandler";

export default function BookmarksPage() {
  const { query, setQuery } = useSearchHandler();
  const { storedMedia } = useContext(AppContext);
  const data = useFilter(storedMedia, query);

  return (
    <>
      <div className="flex flex-col flex-1 w-full gap-8">
        <div className="flex flex-col flex-1 w-full p-3 gap-8">
          <SearchBar
            query={query}
            placeholder="Search for bookmarked shows"
            onSearch={(value: string) => setQuery(value)}
          />
          <div className="flex flex-col justify-center items-stretch gap-4 w-full">
            <span className="text-app-text text-2xl font-bold">
              Bookmarked Movies
            </span>
            <MediaGrid
              data={data.filter((media) => media.media_type === "movie")}
            />
          </div>
          <div className="flex flex-col justify-center items-stretch gap-4 w-full">
            <span className="text-app-text text-2xl font-bold">
              Bookmarked TV Series
            </span>
            <MediaGrid
              data={data.filter((media) => media.media_type === "tv")}
            />
          </div>
        </div>
      </div>
    </>
  );
}
