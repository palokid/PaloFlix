const GENRE_MAP: Record<number, string> = {
  // Movie Genres
  28: "Action",
  12: "Abenteuer",
  16: "Animation",
  35: "Komödie",
  80: "Krimi",
  99: "Dokumentarfilm",
  18: "Drama",
  10751: "Familie",
  14: "Fantasy",
  36: "Historie",
  27: "Horror",
  10402: "Musik",
  9648: "Mystery",
  10749: "Liebesfilm",
  878: "Science Fiction",
  10770: "TV-Film",
  53: "Thriller",
  10752: "Kriegsfilm",
  37: "Western",

  // TV Genres
  10759: "Action & Adventure",
  10762: "Kids",
  10763: "News",
  10764: "Reality",
  10765: "Sci-Fi & Fantasy",
  10766: "Soap",
  10767: "Talk",
  10768: "War & Politics",
};

export default function getMediaGenres(genreIds: number[] = []): string[] {
  return genreIds
    .map((id) => GENRE_MAP[id])
    .filter((name): name is string => Boolean(name));
}
