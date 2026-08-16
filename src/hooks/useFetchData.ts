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
    async function getData() {
      try {
        const response = await fetch(url);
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

        setData(finalData);
      } catch (error) {
        console.log("Error: ", error);
      } finally {
        setIsLoading(false);
      }
    }
    getData();
  }, [url, type]);

  return {
    data,
    isLoading,
    error,
  };
}
