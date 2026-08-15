import { useState } from "react";
import HomePage from "./HomePage";
import NavigationBar from "./NavigationBar";
import type { Page } from "../types/types";
import MoviesPage from "./MoviesPage";
import TvSeriesPage from "./TvSeriesPage";
import BookmarksPage from "./BookmarksPage";
import useLocalStorage from "../hooks/useLocalStorage";
import { AppContext } from "../contexts/AppContext";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const { storedMedia, saveStoredMedia } = useLocalStorage();

  return (
    <AppContext.Provider value={{ storedMedia, saveStoredMedia }}>
      <div className="min-h-screen w-full bg-dark-bg flex flex-col lg:flex-row gap-5 lg:p-4 items-stretch">
        <div className="lg:h-full lg:w-15 w-full h-15">
          <NavigationBar
            page={page}
            onSelect={(value: Page) => setPage(value)}
          />
        </div>
        <div className="flex flex-col min-w-0 items-stretch w-full flex-1">
          {page === "home" && <HomePage />}
          {page === "movies" && <MoviesPage />}
          {page === "tv-series" && <TvSeriesPage />}
          {page === "bookmarks" && <BookmarksPage />}
        </div>
      </div>
    </AppContext.Provider>
  );
}
