import { useContext } from "react";
import type { MediaItem } from "../types/types";
import MediaCard from "./MediaCard";
import { AppContext } from "../contexts/AppContext";

interface MediaGridProps {
  data: MediaItem[];
  onSaveData: (item: MediaItem) => void;
  onSelect: (item: MediaItem) => void;
}

export default function MediaGrid({
  data,
  onSaveData,
  onSelect,
}: MediaGridProps) {
  const { storedMedia } = useContext(AppContext);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {data.map((movie) => {
        if (storedMedia.find((value) => value.imdbID === movie.imdbID)) {
          movie.isBookmarked = true;
        }

        return (
          <MediaCard
            data={movie}
            type="feed"
            key={movie.imdbID}
            onSave={() => onSaveData(movie)}
            onSelect={() => onSelect(movie)}
          />
        );
      })}
    </div>
  );
}
