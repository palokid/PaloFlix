import type { Genre } from "../types/types";

export default function getMediaGenres(genreIds: Genre[] = []): string[] {
  return genreIds.map((genre) => genre.name);
}
