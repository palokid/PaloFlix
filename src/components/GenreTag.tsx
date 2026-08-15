interface GenreTagProps {
  name: string;
}

export default function GenreTag({ name }: GenreTagProps) {
  return (
    <span
      className="text-white text-sm lg:text-base bg-muted hover:bg-accent-hover rounded-xl px-2 py-1 select-none
      transition-all ease-in"
    >
      {name.trim()}
    </span>
  );
}
