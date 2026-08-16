import type React from "react";

export default function getInputValue(
  ref: React.RefObject<HTMLInputElement | null>,
) {
  return ref ? (ref.current ? ref.current.value : null) : null;
}
