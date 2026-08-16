import MEDIA_COLLECTION from "../data/sample";
import MediaGrid from "./MediaGrid";
import type { MediaItem } from "../types/types";

interface FeedTrackProps {
  onSelect: (item: MediaItem) => void;
}

export default function FeedTrack({ onSelect }: FeedTrackProps) {
  return (
    <div className="flex flex-col justify-center items-stretch gap-4 w-full h-full">
      <span className="text-white text-2xl">Recommended for you</span>
      <MediaGrid data={MEDIA_COLLECTION.feed} onSelect={onSelect} />
    </div>
  );
}
