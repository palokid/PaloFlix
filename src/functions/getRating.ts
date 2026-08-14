export type SimpleRating = "E" | "PG" | "18+";

export default function getRating(omdbRated?: string): SimpleRating {
  if (!omdbRated || omdbRated === "N/A" || omdbRated === "Unrated") {
    return "E";
  }

  const rating = omdbRated.toUpperCase().trim();

  if (["R", "NC-17", "TV-MA"].includes(rating)) {
    return "18+";
  }

  if (["PG", "PG-13", "TV-PG", "TV-14"].includes(rating)) {
    return "PG";
  }

  return "E";
}
