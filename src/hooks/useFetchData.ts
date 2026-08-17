import { useEffect, useState } from "react";
import type { MediaItem, TrendingResponse } from "../types/types";

export default function useFetchData(
  url: string,
  type: "movie" | "tv" | "multi",
) {
  const [data, setData] = useState<MediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function getData() {
      try {
        const response = await fetch(url, { signal });
        if (!response.ok) setError("Result not found");

        const json: TrendingResponse = await response.json();
        const finalData = json.results
          .map((item) => ({
            ...item,
            media_type: type === "multi" ? item.media_type : type,
            is_bookmarked: false,
          }))
          .filter(
            (item) => item.media_type === "movie" || item.media_type === "tv",
          );

        const uniqueData = Array.from(
          new Map(
            [...data, ...finalData].map((item) => [
              `${item.media_type ?? "movie"}-${item.id}`,
              item,
            ]),
          ).values(),
        );
        setData(uniqueData);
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
  }, [url]);

  return {
    data,
    isLoading,
    error,
  };
}
