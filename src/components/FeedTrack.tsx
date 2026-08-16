import MediaGrid from "./MediaGrid";
import type { MediaItem } from "../types/types";
import useFetchData from "../hooks/useFetchData";
import getTrendingDataUrl from "../functions/getTrendingDataUrl";
import LoadingWidget from "./LoadingWidget";
import { useState } from "react";

interface FeedTrackProps {
  onSelect: (item: MediaItem) => void;
}

export default function FeedTrack({ onSelect }: FeedTrackProps) {
  const [url, setUrl] = useState(getTrendingDataUrl(3));
  const { data, isLoading, error } = useFetchData(url, "multi");
  return (
    <div className="flex flex-col justify-center items-stretch gap-4 w-full flex-1">
      <span className="text-white text-2xl font-bold">Recommended for you</span>
      {error ? (
        <></>
      ) : isLoading ? (
        <LoadingWidget />
      ) : (
        <MediaGrid data={data} onSelect={onSelect} />
      )}
    </div>
  );
}
