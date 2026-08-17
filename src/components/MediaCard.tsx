import { MdBookmarkBorder, MdBookmark } from "react-icons/md";
import type { MediaItem } from "../types/types";
import { LuDot } from "react-icons/lu";
import getYear from "../functions/getYear";
import capitalize from "../functions/capitalize";
import getPosterUrl from "../functions/getPosterUrl";
import getMediaTitle from "../functions/getMediaTitle";

interface MediaCardProps {
  data: MediaItem;
  type: "trending" | "feed";
  onSave: () => void;
  onSelect: () => void;
}

export default function MediaCard({
  data,
  type,
  onSave,
  onSelect,
}: MediaCardProps) {
  switch (type) {
    case "trending":
      return (
        <div
          className="flex flex-col justify-between items-stretch w-70 md:w-100 lg:w-120 animate-fade-in
          rounded-xl p-2 shrink-0 select-none cursor-pointer hover:bg-dark-surface transition-all
          bg-no-repeat ease-in-out hover:scale-105 overflow-hidden relative aspect-2/1 "
        >
          <img
            src={getPosterUrl(data)}
            className="absolute inset-y-0 left-0 w-full h-full object-cover object-center aspect-video z-1"
            loading="lazy"
          />
          <div className="flex flex-row justify-end w-full z-2">
            {data.is_bookmarked ? (
              <MdBookmark
                className={`text-white bg-black/50 size-10 rounded-full p-2 
                ${data.is_bookmarked ? "animate-fade-in" : "animate-fade-out"}`}
                onClick={onSave}
              />
            ) : (
              <MdBookmarkBorder
                className={`text-white bg-black/50 size-10 rounded-full p-2 
                ${data.is_bookmarked ? "animate-fade-out" : "animate-fade-in"}`}
                onClick={onSave}
              />
            )}
          </div>
          <div
            className="flex flex-col w-fit max-w-2/3 bg-black/30 rounded-xl p-2 cursor-pointer overflow-clip z-2"
            onClick={onSelect}
          >
            <div className="flex flex-row justify-start items-center *:text-white *:text-xs lg:*:text-base">
              <span>{getYear(data)}</span>
              <LuDot />
              <span>{capitalize(data)}</span>
            </div>
            <span className="text-white font-bold text-md lg:text-xl line-clamp-1">
              {getMediaTitle(data)}
            </span>
          </div>
        </div>
      );
    case "feed":
      return (
        <div
          className="flex flex-col justify-between overflow-clip rounded-xl select-none animate-fade-in
          hover:bg-dark-surface transition-all ease-in-out hover:scale-105"
        >
          <div
            className="aspect-video rounded-xl bg-no-repeat p-2 bg-cover bg-center"
            style={{ backgroundImage: `url("${getPosterUrl(data)}")` }}
          >
            <div className="flex flex-row justify-end w-full">
              {data.is_bookmarked ? (
                <MdBookmark
                  className={`text-white bg-black/50 size-10 rounded-full p-2 cursor-pointer 
                  ${data.is_bookmarked ? "animate-fade-in" : "animate-fade-out"}`}
                  onClick={onSave}
                />
              ) : (
                <MdBookmarkBorder
                  className={`text-white bg-black/50 size-10 rounded-full p-2 cursor-pointer 
                  ${data.is_bookmarked ? "animate-fade-out" : "animate-fade-in"}`}
                  onClick={onSave}
                />
              )}
            </div>
          </div>
          <div
            className="flex flex-col w-fit rounded-xl p-2 gap-1 cursor-pointer"
            onClick={onSelect}
          >
            <div className="flex flex-row justify-start items-center *:text-white *:text-base md:*:text-base">
              <span>{getYear(data)}</span>
              <LuDot />
              <span>{capitalize(data)}</span>
            </div>
            <span className="text-white font-bold text-sm md:text-xl whitespace-nowrap text-ellipsis">
              {getMediaTitle(data)}
            </span>
          </div>
        </div>
      );
  }
}
