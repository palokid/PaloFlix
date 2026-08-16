import { apiKey } from "../env";

export default function getTrendingMediaUrl(type: "movie" | "tv") {
  return `https://api.themoviedb.org/3/trending/${type}/week?api_key=${apiKey}`;
}
