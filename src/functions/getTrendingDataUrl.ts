import { apiKey } from "../env";

export default function getTrendingDataUrl(page: number = 1) {
  return `https://api.themoviedb.org/3/trending/all/day?api_key=${apiKey}&page=${page}`;
}
