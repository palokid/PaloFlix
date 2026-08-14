import { useEffect, useRef } from "react";

export default function useScroller() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const target = ref.current;
    if (!target) return;

    function scroll(e: globalThis.WheelEvent) {
      e.preventDefault();

      target.scrollBy({
        left: e.deltaY * 4,
        behavior: "smooth",
      });
    }

    target.addEventListener("wheel", scroll, { passive: false });
    return () => target.removeEventListener("wheel", scroll);
  }, [ref]);

  return { ref };
}
