import { IoSearch } from "react-icons/io5";

interface SearchBarProps {
  placeholder: string;
}

export default function SearchBar({ placeholder }: SearchBarProps) {
  return (
    <div className="flex flex-row justify-start items-start w-full gap-4">
      <IoSearch className="size-7 text-white" />
      <input
        className="text-white text-xl outline-none w-full"
        placeholder={placeholder}
      />
    </div>
  );
}
