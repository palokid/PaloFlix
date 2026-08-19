import { MdBookmarkBorder, MdBookmark } from "react-icons/md";
import type { MediaItem } from "../types/types";
import { LuDot } from "react-icons/lu";
import getYear from "../functions/getYear";
import capitalize from "../functions/capitalize";
import getPosterUrl from "../functions/getPosterUrl";
import getMediaTitle from "../functions/getMediaTitle";
import { Link, useLocation } from "react-router-dom";

interface MediaCardProps {
  data: MediaItem;
  type: "trending" | "feed" | "recommendation";
  onSave: () => void;
}

export default function MediaCard({ data, type, onSave }: MediaCardProps) {
  const location = useLocation();

  switch (type) {
    case "trending":
      return (
        <div
          className="flex flex-col justify-between items-stretch animate-fade-in flex-1 w-full h-100 md:h-110 lg:h-120 aspect-2/3
          rounded-xl p-2 select-none cursor-pointer transition-all hover:ring-3 hover:ring-app-border
          ease-in-out hover:scale-105 relative border-2 border-app-border hover:border-app-accent"
        >
          <Link
            to={`/media/${data.media_type}/${data.id}`}
            state={{ backgroundLocation: location }}
          >
            <img
              src={getPosterUrl(data)}
              alt={`${getMediaTitle(data)} poster`}
              className="absolute inset-0 rounded-2xl  object-center object-cover"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </Link>

          <div className="absolute inset-y-0 right-0 flex flex-row justify-end size-fit p-2">
            {data.is_bookmarked ? (
              <MdBookmark
                className={`text-app-accent bg-black/50 size-10 rounded-full p-2 
                ${data.is_bookmarked ? "animate-fade-in" : "animate-fade-out"}`}
                onClick={onSave}
              />
            ) : (
              <MdBookmarkBorder
                className={`text-app-text bg-black/50 size-10 rounded-full p-2 
                ${data.is_bookmarked ? "animate-fade-out" : "animate-fade-in"}`}
                onClick={onSave}
              />
            )}
          </div>
          <div
            className="absolute bottom-0 left-0 flex flex-col max-w-2/3 bg-black/30 rounded-xl
            m-2 p-2 cursor-pointer overflow-hidden"
          >
            <div className="flex flex-row justify-start items-center *:text-app-text *:text-xs lg:*:text-base">
              <span>{getYear(data)}</span>
              <LuDot />
              <span>{capitalize(data)}</span>
            </div>
            <span className="text-app-text font-bold text-md lg:text-xl line-clamp-1">
              {getMediaTitle(data)}
            </span>
          </div>
        </div>
      );
    case "feed":
      return (
        <div
          className="flex flex-col justify-between overflow-clip rounded-2xl select-none animate-fade-in border-2 border-app-border
           hover:bg-app-accent transition-all ease-in-out hover:scale-105 relative hover:ring-3 hover:ring-app-border"
        >
          <Link
            to={`/media/${data.media_type}/${data.id}`}
            state={{ backgroundLocation: location }}
          >
            <img
              className="rounded-2xl bg-no-repeat p-2 object-cover object-center cursor-pointer"
              alt={`${getMediaTitle(data)} poster`}
              src={getPosterUrl(data)}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </Link>
          <div className="absolute inset-y-0 right-0 flex flex-row justify-end size-fit p-4">
            {data.is_bookmarked ? (
              <MdBookmark
                className={`text-app-accent bg-black/50 size-10 rounded-full p-2 cursor-pointer
                  ${data.is_bookmarked ? "animate-fade-in" : "animate-fade-out"}`}
                onClick={onSave}
              />
            ) : (
              <MdBookmarkBorder
                className={`text-app-text bg-black/50 size-10 rounded-full p-2 cursor-pointer
                  ${data.is_bookmarked ? "animate-fade-out" : "animate-fade-in"}`}
                onClick={onSave}
              />
            )}
          </div>
          <Link
            to={`/media/${data.media_type}/${data.id}`}
            state={{ backgroundLocation: location }}
          >
            <div className="flex flex-col w-fit rounded-xl p-2 gap-1 cursor-pointer">
              <div className="flex flex-row justify-start items-center *:text-app-text *:text-base md:*:text-base">
                <span>{getYear(data)}</span>
                <LuDot />
                <span>{capitalize(data)}</span>
              </div>
              <span className="text-app-text font-bold text-sm md:text-xl whitespace-nowrap text-ellipsis">
                {getMediaTitle(data)}
              </span>
            </div>
          </Link>
        </div>
      );
    case "recommendation":
      return (
        <div
          className="flex flex-col justify-between items-stretch animate-fade-in flex-1 w-full h-50 md:h-55 lg:h-60 aspect-2/3
          rounded-xl p-2 select-none cursor-pointer hover:bg-app-accent transition-all hover:ring-3 hover:ring-app-border
          ease-in-out hover:scale-105 relative border-2 border-app-border hover:border-app-accent"
        >
          <Link
            to={`/media/${data.media_type}/${data.id}`}
            state={{ backgroundLocation: location }}
          >
            <img
              src={getPosterUrl(data)}
              alt={`${getMediaTitle(data)} poster`}
              className="absolute inset-0 rounded-2xl  object-center object-cover"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </Link>
          <div className="absolute inset-y-0 right-0 flex flex-row justify-end size-fit p-2">
            {data.is_bookmarked ? (
              <MdBookmark
                className={`text-app-accent bg-black/50 size-10 rounded-full p-2
                ${data.is_bookmarked ? "animate-fade-in" : "animate-fade-out"}`}
                onClick={onSave}
              />
            ) : (
              <MdBookmarkBorder
                className={`text-app-text bg-black/50 size-10 rounded-full p-2
                ${data.is_bookmarked ? "animate-fade-out" : "animate-fade-in"}`}
                onClick={onSave}
              />
            )}
          </div>
        </div>
      );
  }
}
