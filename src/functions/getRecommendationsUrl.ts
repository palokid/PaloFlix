import { apiKey } from "../env";

export default function getRecommendationsUrl(
  type: "movie" | "tv",
  id: string,
  page: number,
) {
  return `https://api.themoviedb.org/3/${type}/${id}/recommendations?api_key=${apiKey}&page=${page}`;
}
