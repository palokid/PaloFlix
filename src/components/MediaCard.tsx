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
          className="flex flex-col justify-between items-stretch min-w-90 lg:min-w-120 aspect-video animate-fade-in
          rounded-xl p-2 shrink-0 select-none cursor-pointer hover:bg-dark-surface transition-all bg-center bg-cover
          bg-no-repeat ease-in-out hover:scale-105 overflow-visible"
          style={{ backgroundImage: `url("${getPosterUrl(data)}")` }}
        >
          <div className="flex flex-row justify-end w-full">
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
            className="flex flex-col w-fit bg-black/30 rounded-xl p-2 cursor-pointer"
            onClick={onSelect}
          >
            <div className="flex flex-row justify-start items-center *:text-white *:text-xs lg:*:text-base">
              <span>{getYear(data)}</span>
              <LuDot />
              <span>{capitalize(data)}</span>
            </div>
            <span className="text-white font-bold text-md lg:text-xl">
              {getMediaTitle(data)}
            </span>
          </div>
        </div>
      );
    case "feed":
      return (
        <div
          className="flex flex-col justify-between overflow-clip rounded-xl select-none
          hover:bg-dark-surface transition-all ease-in-out hover:scale-105 animate-fade-in"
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
