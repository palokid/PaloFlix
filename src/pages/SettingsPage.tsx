import React, { useContext, useRef } from "react";
import { AppContext } from "../contexts/AppContext";
import { themes } from "../types/types";
import ThemeWidget from "../components/ThemeWidget";
import { MAX_FILE_SIZE } from "../data/sample";

export default function SettingsPage() {
  const { settings, saveSettings } = useContext(AppContext);
  const ref = useRef<HTMLInputElement | null>(null);

  function onChange(e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      alert("Image size exceeds 1MB. Select a smaller photo.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;

      saveSettings(undefined, base64String);
    };

    reader.readAsDataURL(file);
  }

  return (
    <div className="flex flex-col justify-center items-center flex-1 w-full">
      <div
        className="flex flex-col flex-1 justify-start items-center w-full lg:w-1/2 gap-10
        border-2 border-app-border p-10 rounded-2xl bg-app-surface"
      >
        <input
          ref={ref}
          type="file"
          className="border-2 border-app-border rounded-xl opacity-0"
          accept="image/png, image/jpeg, image/webp"
          onChange={onChange}
        />
        <img
          onClick={() => ref?.current?.click()}
          src={settings.profile_picture}
          className="rounded-full w-50 aspect-square border-b-2 border-app-border shadow-app-accent shadow-xl
          object-center object-cover hover:scale-110 cursor-pointer overflow-clip"
        />
        <div className="size-full p-2 rounded-2xl">
          <span className="text-app-text text-3xl lg:text-4xl font-bold">
            Themes
          </span>
          <div className="grid grid-cols-2 lg:grid-cols-3 w-full gap-2 lg:gap-5 mt-5">
            {themes.map((theme) => (
              <ThemeWidget theme={theme} key={theme} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
