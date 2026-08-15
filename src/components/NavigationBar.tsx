import {
  MdMovieCreation,
  MdLocalMovies,
  MdTv,
  MdBookmark,
} from "react-icons/md";

import { HiViewGrid } from "react-icons/hi";
import type { Page } from "../types/types";

interface NavigationBarProps {
  page: Page;
  onSelect: (value: Page) => void;
}

export default function NavigationBar({ page, onSelect }: NavigationBarProps) {
  return (
    <nav
      className="fixed inset-y-0 left-0 flex flex-row lg:flex-col justify-between items-center lg:h-full lg:w-15 w-full h-15 z-99999
      bg-dark-surface rounded-b-xl lg:min-h-full lg:py-8 p-3 lg:rounded-r-xl"
    >
      <MdMovieCreation
        className="text-accent hover:text-accent-hover size-10 transition-all ease-in-out"
        onClick={() => onSelect("home")}
      />
      <div
        className="flex flex-row lg:flex-col justify-start items-center gap-5 *:size-7
          *:tranistion-all *:ease-in-out *:cursor-pointer"
      >
        <HiViewGrid
          onClick={() => onSelect("home")}
          className={`${page === "home" ? "text-white" : "text-muted"}`}
        />
        <MdLocalMovies
          onClick={() => onSelect("movies")}
          className={`${page === "movies" ? "text-white" : "text-muted"}`}
        />
        <MdTv
          onClick={() => onSelect("tv-series")}
          className={`${page === "tv-series" ? "text-white" : "text-muted"}`}
        />
        <MdBookmark
          onClick={() => onSelect("bookmarks")}
          className={`${page === "bookmarks" ? "text-white" : "text-muted"}`}
        />
      </div>
      <img
        src="./public/user-logo.png"
        className="size-7 rounded-full border-2 border-white"
      />
    </nav>
  );
}
