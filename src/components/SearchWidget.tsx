import type { MediaItem } from "../types/types";
import MediaGrid from "./MediaGrid";

interface SearchWidgetProps {
  query: string;
  searchResult: MediaItem[];
  onSelect: (item: MediaItem) => void;
}

export default function SearchWidget({
  query,
  searchResult,
  onSelect,
}: SearchWidgetProps) {
  return (
    <div className="flex flex-col flex-1 w-full gap-5">
      {query ? (
        <span className="text-white text-2xl">
          Found {searchResult.length} results for <q>{query}</q>
        </span>
      ) : null}
      <MediaGrid data={searchResult} onSelect={onSelect} />
    </div>
  );
}
