import { useEffect, useState } from "react";

export default function useInfinitePagination(inittialValue: number) {
  const [page, setPage] = useState(inittialValue);

  useEffect(() => {
    function onScrollEnd() {
      setPage((page) => page + 1);
    }

    document.addEventListener("scrollend", onScrollEnd);
    return () => document.removeEventListener("scrollend", onScrollEnd);
  }, []);

  return { page, setPage };
}
