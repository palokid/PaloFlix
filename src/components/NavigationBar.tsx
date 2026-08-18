import {
  MdMovieCreation,
  MdLocalMovies,
  MdTv,
  MdBookmark,
} from "react-icons/md";

import { HiViewGrid } from "react-icons/hi";
import { NavLink } from "react-router-dom";

export default function NavigationBar() {
  return (
    <nav
      className="fixed inset-y-0 left-0 flex flex-row lg:flex-col justify-between items-center lg:h-full lg:w-15 w-full h-15
      bg-dark-surface rounded-b-xl lg:min-h-full lg:py-8 p-3 lg:rounded-r-xl"
    >
      <NavLink to="/home">
        <MdMovieCreation className="text-accent hover:text-accent-hover size-10 transition-all ease-in-out" />
      </NavLink>

      <div
        className="flex flex-row lg:flex-col justify-start items-center gap-5 *:size-7
          *:tranistion-all *:ease-out *:cursor-pointer"
      >
        <NavLink
          to="/home"
          className={({ isActive }) =>
            `${isActive ? "text-white" : "text-muted"}`
          }
        >
          <HiViewGrid className="size-7" />
        </NavLink>

        <NavLink
          to="/movies"
          className={({ isActive }) =>
            `${isActive ? "text-white" : "text-muted"}`
          }
        >
          <MdLocalMovies className="size-7" />
        </NavLink>
        <NavLink
          to="/tv-series"
          className={({ isActive }) =>
            `${isActive ? "text-white" : "text-muted"}`
          }
        >
          <MdTv className="size-7" />
        </NavLink>

        <NavLink
          to="/bookmarks"
          className={({ isActive }) =>
            `${isActive ? "text-white" : "text-muted"}`
          }
        >
          <MdBookmark className="size-7" />
        </NavLink>
      </div>
      <img
        src="/user-logo.png"
        className="size-10 rounded-full border-2 border-white"
      />
    </nav>
  );
}
