import { FaArrowLeft } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import type { MediaItem } from "../types/types";
import GenreTag from "./GenreTag";
import { MdBookmark, MdBookmarkBorder } from "react-icons/md";
import useAnimationUnmount from "../hooks/useAnimationUnmount";
import { useContext, useState } from "react";
import { AppContext } from "../contexts/AppContext";
import getPosterUrl from "../functions/getPosterUrl";
import getMediaTitle from "../functions/getMediaTitle";
import getMediaGenres from "../functions/getMediaGenres";
import MediaRecommendations from "./MediaRecommendations";

interface MediaDetailsProps {
  data: MediaItem;
  onClose: () => void;
}

export default function MediaDetails({ data, onClose }: MediaDetailsProps) {
  const [currentMedia, setCurrentMedia] = useState<MediaItem | null>(null);
  const { saveStoredMedia } = useContext(AppContext);
  const { isClosing, onClosing, handleAnimationEnd } =
    useAnimationUnmount(onClose);

  return currentMedia ? (
    <MediaDetails data={currentMedia} onClose={() => setCurrentMedia(null)} />
  ) : (
    <div
      className={`flex flex-col flex-1 w-full lg:justify-center items-stretch relative rounded-2xl overflow-hidden py-5
                ${isClosing ? "animate-fade-out" : "animate-fade-in"}`}
      onAnimationEnd={handleAnimationEnd}
    >
      <FaArrowLeft
        className="absolute inset-y-0 left-1 top-1 text-white size-10 z-4 p-2 bg-black/40 rounded-full"
        onClick={onClosing}
      />
      <img
        src={getPosterUrl(data)}
        alt={`${getMediaTitle(data)} poster`}
        className="absolute inset-0  w-full h-2/3 lg:left-1/3 lg:h-full lg:aspect-video object-center object-cover z-1 rounded-2xl select-none"
      />
      <div
        className="absolute inset-0 size-full bg-linear-to-t lg:bg-linear-to-r from-black via-black via-50%
        to-transparent backdrop-blur-[20px] mask-[linear-gradient(to_top,black_40%,transparent_100%)]
        lg:mask-[linear-gradient(to_right,black_40%,transparent_100%)] z-2 rounded-2xl select-none"
      ></div>
      <div
        className="flex flex-col justify-end lg:justify-center items-start flex-1 animate-fade-in
        lg:w-1/2 lg:h-1/3 z-3 lg:p-0 lg:pl-50 gap-4 lg:gap-10 p-3"
      >
        <span className="text-white text-4xl lg:text-6xl wrap-normal font-bold line-clamp-2">
          {getMediaTitle(data)}
        </span>
        <div className="flex flex-row justify-center items-center *:text-muted gap-2">
          <div className="flex flex-row justify-center items-center gap-2">
            {getMediaGenres(data.genre_ids).map((genre) => (
              <GenreTag name={genre} key={genre} />
            ))}
          </div>
        </div>
        <p className="text-white text-md lg:text-2xl">{data.overview}</p>
        <div className="flex flex-row justify-between items-center w-full">
          <div className="flex flex-col justify-center items-center gap-2">
            <img src="/imdb_logo.webp" className="h-6 lg:h-8 aspect-video" />
            <div className="flex flex-col justify-center items-center">
              <FaStar className="size-6 lg:size-8 text-yellow-500" />
              <span className="text-white text-xs lg:text-base">
                <b>{data.vote_average}</b>/10
              </span>
            </div>
          </div>

          <div className="flex flex-row justify-end w-full">
            {data.is_bookmarked ? (
              <MdBookmark
                className={`text-white bg-black/50 size-10 lg:size-15 rounded-full p-2 cursor-pointer border border-white
                  ${data.is_bookmarked ? "animate-fade-in" : "animate-fade-out"}`}
                onClick={() => saveStoredMedia(data)}
              />
            ) : (
              <MdBookmarkBorder
                className={`text-white bg-black/50 size-10 lg:size-15 rounded-full p-2 cursor-pointer border border-white
                  ${data.is_bookmarked ? "animate-fade-out" : "animate-fade-in"}`}
                onClick={() => saveStoredMedia(data)}
              />
            )}
          </div>
        </div>
        <MediaRecommendations currentMedia={data} onSelect={setCurrentMedia} />
      </div>
    </div>
  );
}
