import { apiKey } from "../env";

export default function getQueryUrl(
  query: string,
  type: "movie" | "tv" | "multi",
  page: number,
) {
  return `https://api.themoviedb.org/3/search/${type}?api_key=${apiKey}&query=${encodeURIComponent(query.trim().toLowerCase())}&page=${page}`;
}
