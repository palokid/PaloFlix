import SearchBar from "../components/SearchBar";
import TrendingTrack from "../components/TrendingTrack";
import FeedTrack from "../components/FeedTrack";
import SearchWidget from "../components/SearchWidget";
import { Activity } from "react";
import useSearchHandler from "../hooks/useSearchHandler";

export default function HomePage() {
  const { query, setQuery } = useSearchHandler();

  return (
    <div className="flex flex-col flex-1 w-full">
      <div className="flex flex-col gap-5  flex-1 w-full p-3">
        <SearchBar
          query={query}
          placeholder="Search for Movies or TV series"
          onSearch={setQuery}
        />
        {query && <SearchWidget key={query} type={"multi"} query={query} />}
        <Activity mode={query ? "hidden" : "visible"}>
          <TrendingTrack />
          <FeedTrack />
        </Activity>
      </div>
    </div>
  );
}
