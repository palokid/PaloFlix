import { useEffect, useRef, useState } from "react";

export default function useScroller() {
  const [isPaused, setIsPaused] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const target = ref.current;
    if (!target) return;

    function onAutoScroll() {
      if (!target) return;
      if (!isPaused) {
        target.scrollLeft += 1;
      }
    }
    function onScroll(e: globalThis.WheelEvent) {
      if (!target) return;
      e.preventDefault();

      target.scrollBy({
        left: e.deltaY * 4,
        behavior: "smooth",
      });
    }

    const timeout = setInterval(onAutoScroll, 20);
    target.addEventListener("wheel", onScroll, { passive: false });
    return () => {
      target.removeEventListener("wheel", onScroll);
      clearInterval(timeout);
    };
  }, [ref, isPaused]);

  return { ref, setIsPaused };
}
