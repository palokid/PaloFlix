import React, { useEffect } from "react";

export default function useTrackPager(
  ref: React.RefObject<HTMLDivElement | null>,
  setPage: React.Dispatch<React.SetStateAction<number>>,
) {
  useEffect(() => {
    if (!ref?.current) return;
    const target = ref.current;

    function onScrollEnd() {
      const maxScroll = target.scrollWidth - target.clientWidth;

      if (target.scrollLeft >= maxScroll - 5) {
        setPage((value) => value + 1);
      }
    }
    target.addEventListener("scrollend", onScrollEnd);
    return () => target.removeEventListener("scrollend", onScrollEnd);
  }, [ref.current, setPage]);
}
