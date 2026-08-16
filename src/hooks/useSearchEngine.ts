import { useState } from "react";
import type { MediaItem } from "../types/types";
import useDebounce from "./useDebounce";
import fetchData from "../functions/fetchData";

export default function useSearchEngine(data: MediaItem[]) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 400);
  const result = fetchData(data, debouncedQuery);

  return {
    query: query,
    onSearch: (value: string) => {
      setQuery(value);
    },
    searchResult: result,
  };
}
