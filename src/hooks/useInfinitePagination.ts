import { useEffect, useState } from "react";

export default function useInfinitePagination(initialValue: number) {
  const [page, setPage] = useState(initialValue);
  useEffect(() => {
    function onScrollEnd() {
      setPage((page) => page + 1);
    }

    document.addEventListener("scrollend", onScrollEnd);
    return () => document.removeEventListener("scrollend", onScrollEnd);
  }, []);

  return { page, setPage };
}
