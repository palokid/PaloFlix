import { useEffect, useState } from "react";
import type { MediaItem } from "../types/types";
import getMediaUrl from "../functions/getMediaUrl";

export default function useFetchSingleData(
  type: "movie" | "tv" | "",
  id: string,
) {
  const [data, setData] = useState<MediaItem>({} as MediaItem);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function getData() {
      try {
        const response = await fetch(getMediaUrl(type, id), { signal });
        if (!response.ok) setError("Result not found");

        const json: MediaItem = await response.json();
        setData({ ...json, is_bookmarked: false });
      } catch (error) {
        if (error instanceof Error) {
          if (error.name === "AbortError") return;
          console.log("Error: ", error);
          setError(error.message);
        } else {
          console.log("Unexpected Error occurred: ", String(error));
        }
      } finally {
        setIsLoading(false);
      }
    }
    getData();

    return () => controller.abort();
  }, [id, type]);

  return {
    data,
    isLoading,
    error,
  };
}
