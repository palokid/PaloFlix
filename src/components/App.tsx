import { useState } from "react";
import HomePage from "./HomePage";
import NavigationBar from "./NavigationBar";
import type { Page } from "../types/types";
import BookmarksPage from "./BookmarksPage";
import useLocalStorage from "../hooks/useLocalStorage";
import { AppContext } from "../contexts/AppContext";
import MediaBrowserPage from "./MediaBrowserPage";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const { storedMedia, saveStoredMedia } = useLocalStorage();

  return (
    <AppContext.Provider value={{ storedMedia, saveStoredMedia }}>
      <div className="min-h-screen w-full bg-dark-bg flex flex-col lg:flex-row lg:p-4 items-stretch">
        <div className="lg:h-full lg:w-15 w-full h-15">
          <NavigationBar
            page={page}
            onSelect={(value: Page) => setPage(value)}
          />
        </div>
        <div className="flex flex-col min-w-0 items-stretch w-full flex-1">
          {page === "home" && <HomePage />}
          {page === "movies" && (
            <MediaBrowserPage type="movie" placeholder="Search for Movies" />
          )}
          {page === "tv-series" && (
            <MediaBrowserPage type="tv" placeholder="Search for TV Series" />
          )}
          {page === "bookmarks" && <BookmarksPage />}
        </div>
      </div>
    </AppContext.Provider>
  );
}
