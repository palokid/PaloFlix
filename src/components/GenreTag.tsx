interface GenreTagProps {
  name: string;
}

export default function GenreTag({ name }: GenreTagProps) {
  return (
    <span
      className="text-app-text text-sm lg:text-base bg-app-bg hover:bg-app-accent rounded-xl px-2 py-1 select-none
      transition-all ease-in border border-app-border"
    >
      {name.trim()}
    </span>
  );
}
