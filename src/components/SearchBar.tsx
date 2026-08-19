import { useEffect, useRef } from "react";
import { IoSearch } from "react-icons/io5";

interface SearchBarProps {
  query: string;
  placeholder: string;
  onSearch: (value: string) => void;
}

export default function SearchBar({
  query,
  placeholder,
  onSearch,
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const ref = inputRef.current;
    function leave() {
      if (!ref) return;
      if (!ref.value) {
        ref.value = query;
      }
    }
    leave();
  }, [query]);

  return (
    <div className="flex flex-row justify-start items-start w-full gap-4">
      <IoSearch className="size-7 text-app-text" />
      <input
        className="text-app-text text-xl outline-none w-full"
        placeholder={placeholder}
        onChange={(e) => onSearch(e.target.value)}
        ref={inputRef}
      />
    </div>
  );
}
