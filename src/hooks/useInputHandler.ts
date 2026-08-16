import { useState } from "react";
import useDebounce from "./useDebounce";

export default function useInputHandler() {
  const [prevQuery, setQuery] = useState("");
  const query = useDebounce(prevQuery, 300);

  return [query, setQuery] as const;
}
