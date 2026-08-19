import { apiKey } from "../env";

export default function getMediaUrl(type: "movie" | "tv" | "", id: string) {
  return `https://api.themoviedb.org/3/${type}/${id}?api_key=${apiKey}`;
}
