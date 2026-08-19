import {
  MdMovieCreation,
  MdLocalMovies,
  MdTv,
  MdBookmark,
} from "react-icons/md";

import { HiViewGrid } from "react-icons/hi";
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../contexts/AppContext";

export default function NavigationBar() {
  const { settings } = useContext(AppContext);

  return (
    <nav
      className="fixed inset-y-0 left-0 flex flex-row lg:flex-col justify-between items-center lg:h-full lg:w-15 w-full h-15
      bg-app-surface rounded-b-xl lg:min-h-full lg:py-8 p-3 lg:rounded-r-2xl border-2 border-app-border"
    >
      <NavLink to="/home">
        <MdMovieCreation className="text-app-accent hover:text-app-accent/80 size-10 transition-all ease-in-out" />
      </NavLink>

      <div
        className="flex flex-row lg:flex-col justify-start items-center gap-5 *:size-7
          *:tranistion-all *:ease-out *:cursor-pointer"
      >
        <NavLink
          to="/home"
          className={({ isActive }) =>
            `${isActive ? "text-app-accent" : "text-app-muted"}`
          }
        >
          <HiViewGrid className="size-7" />
        </NavLink>

        <NavLink
          to="/movies"
          className={({ isActive }) =>
            `${isActive ? "text-app-accent" : "text-app-muted"}`
          }
        >
          <MdLocalMovies className="size-7" />
        </NavLink>
        <NavLink
          to="/tv-series"
          className={({ isActive }) =>
            `${isActive ? "text-app-accent" : "text-app-muted"}`
          }
        >
          <MdTv className="size-7" />
        </NavLink>

        <NavLink
          to="/bookmarks"
          className={({ isActive }) =>
            `${isActive ? "text-app-accent" : "text-app-muted"}`
          }
        >
          <MdBookmark className="size-7" />
        </NavLink>
      </div>
      <NavLink
        to="/settings"
        className={({ isActive }) =>
          `${isActive ? "text-app-accent" : "text-app-muted"}`
        }
      >
        <img
          src={settings.profile_picture}
          className="size-9 rounded-full border-2 border-app-accent object-cover object-center"
        />
      </NavLink>
    </nav>
  );
}
