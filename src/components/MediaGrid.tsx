import type { MediaItem } from "../types/types";
import MediaCard from "./MediaCard";
import { useContext } from "react";
import { AppContext } from "../contexts/AppContext";

interface MediaGridProps {
  data: MediaItem[];
  onSelect: (item: MediaItem) => void;
}

export default function MediaGrid({ data, onSelect }: MediaGridProps) {
  const { storedMedia, saveStoredMedia } = useContext(AppContext);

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
            onSave={() => saveStoredMedia(movie)}
            onSelect={() => onSelect(movie)}
          />
        );
      })}
    </div>
  );
}
