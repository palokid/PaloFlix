import HomePage from "../pages/HomePage";
import NavigationBar from "./NavigationBar";
import BookmarksPage from "../pages/BookmarksPage";
import useLocalStorage from "../hooks/useLocalStorage";
import { AppContext } from "../contexts/AppContext";
import MediaBrowserPage from "../pages/MediaBrowserPage";
import { Navigate, Route, Routes } from "react-router-dom";
import MediaDetailsPage from "../pages/MediaDetailsPage";
import SettingsPage from "../pages/SettingsPage";

export default function App() {
  const { storedMedia, saveStoredMedia, settings, saveSettings } =
    useLocalStorage();

  return (
    <AppContext.Provider
      value={{ storedMedia, saveStoredMedia, settings, saveSettings }}
    >
      <div className="min-h-screen w-full bg-dark-bg flex flex-col lg:flex-row lg:p-4 items-stretch">
        <div className="lg:h-full lg:w-15 w-full h-15">
          <NavigationBar />
        </div>
        <div className="flex flex-col min-w-0 items-stretch w-full flex-1">
          <Routes>
            <Route path="/home" element={<HomePage />} />
            <Route
              path="/movies"
              element={
                <MediaBrowserPage
                  key="movie"
                  type="movie"
                  placeholder="Search for Movies"
                />
              }
            />
            <Route
              path="/tv-series"
              element={
                <MediaBrowserPage
                  key="tv"
                  type="tv"
                  placeholder="Search for TV Series"
                />
              }
            />
            <Route path="/bookmarks" element={<BookmarksPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/media/:type/:id" element={<MediaDetailsPage />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </div>
      </div>
    </AppContext.Provider>
  );
}
