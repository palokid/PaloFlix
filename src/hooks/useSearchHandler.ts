import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import useDebounce from "./useDebounce";

export default function useSearchHandler() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = useDebounce(searchParams.get("q"), 300);

  useEffect(() => {
    function onReset() {
      if (!query) setSearchParams({}, { replace: true });
    }
    onReset();
  }, [query, setSearchParams]);

  return {
    query: query ? query : "",
    setQuery: (value: string) =>
      setSearchParams({ q: value }, { replace: true }),
  };
}
