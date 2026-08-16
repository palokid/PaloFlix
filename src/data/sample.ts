import type { MediaCollection, MediaItem } from "../types/types";

export const TRENDING_MEDIA: MediaItem[] = [
  {
    id: 693134,
    media_type: "movie",
    title: "Dune: Part Two",
    overview:
      "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    poster_path: "/1pdfLPoL3VFiB1S22SpFiAM3v39.jpg",
    backdrop_path: "/xOMo8A8M2A3R9i93u1C6pX.jpg",
    vote_average: 8.5,
    vote_count: 510000,
    genre_ids: [28, 12, 18],
    popularity: 1420.35,
    release_date: "2024-03-01",
    is_bookmarked: false,
  },
  {
    id: 872585,
    media_type: "movie",
    title: "Oppenheimer",
    overview:
      "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
    poster_path: "/8Gxv82A3A6K91vA.jpg",
    backdrop_path: "/fm6K1A3v3911.jpg",
    vote_average: 8.8,
    vote_count: 780000,
    genre_ids: [18, 36],
    popularity: 890.12,
    release_date: "2023-07-21",
    is_bookmarked: false,
  },
  {
    id: 100088,
    media_type: "tv",
    name: "The Last of Us",
    overview:
      "After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl who may be humanity's last hope.",
    poster_path: "/u3bA313v39.jpg",
    backdrop_path: "/931v3911.jpg",
    vote_average: 8.8,
    vote_count: 540000,
    genre_ids: [10759, 18],
    popularity: 750.5,
    first_air_date: "2023-01-15",
    is_bookmarked: false,
  },
  {
    id: 95557,
    media_type: "tv",
    name: "Severance",
    overview:
      "Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives.",
    poster_path: "/severance_poster.jpg",
    backdrop_path: "/severance_bg.jpg",
    vote_average: 8.7,
    vote_count: 210000,
    genre_ids: [18, 9648, 10765],
    popularity: 420.1,
    first_air_date: "2022-02-18",
    is_bookmarked: false,
  },
];

export const FEED_MEDIA: MediaItem[] = [
  {
    id: 94605,
    media_type: "tv",
    name: "Arcane",
    overview:
      "Set in the utopian region of Piltover and the oppressed underground of Zaun, the story follows the origins of two iconic League champions-and the power that will tear them apart.",
    poster_path: "/fqld23942394239423942394239.jpg",
    backdrop_path: "/et268L8UqC32924L333M333M333.jpg",
    vote_average: 9.0,
    vote_count: 280000,
    genre_ids: [16, 10759, 10765],
    popularity: 890.12,
    first_air_date: "2021-11-06",
    is_bookmarked: false,
  },
  {
    id: 157336,
    media_type: "movie",
    title: "Interstellar",
    overview:
      "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot is tasked to pilot a spacecraft to find a new planet for humans.",
    poster_path: "/gEU2v33.jpg",
    backdrop_path: "/xJH2v33.jpg",
    vote_average: 8.7,
    vote_count: 2100000,
    genre_ids: [12, 18, 878],
    popularity: 650.0,
    release_date: "2014-11-07",
    is_bookmarked: false,
  },
  {
    id: 324857,
    media_type: "movie",
    title: "Spider-Man: Into the Spider-Verse",
    overview:
      "Teen Miles Morales becomes the Spider-Man of his universe and must join with five spider-powered individuals from other dimensions to stop a threat for all realities.",
    poster_path: "/ii2394.jpg",
    backdrop_path: "/oo2394.jpg",
    vote_average: 8.4,
    vote_count: 660000,
    genre_ids: [16, 28, 12],
    popularity: 510.2,
    release_date: "2018-12-14",
    is_bookmarked: false,
  },
  {
    id: 1396,
    media_type: "tv",
    name: "Breaking Bad",
    overview:
      "A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student.",
    poster_path: "/bb_poster.jpg",
    backdrop_path: "/bb_bg.jpg",
    vote_average: 9.5,
    vote_count: 2150000,
    genre_ids: [80, 18],
    popularity: 990.0,
    first_air_date: "2008-01-20",
    is_bookmarked: false,
  },
  {
    id: 105248,
    media_type: "tv",
    name: "Cyberpunk: Edgerunners",
    overview:
      "A street kid trying to survive in a technology and body modification-obsessed city of the future decides to stay alive by becoming an edgerunner.",
    poster_path: "/cp_poster.jpg",
    backdrop_path: "/cp_bg.jpg",
    vote_average: 8.3,
    vote_count: 130000,
    genre_ids: [16, 10759, 10765],
    popularity: 310.0,
    first_air_date: "2022-09-13",
    is_bookmarked: false,
  },
  {
    id: 244786,
    media_type: "movie",
    title: "Whiplash",
    overview:
      "A promising young drummer enlists at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential.",
    poster_path: "/whiplash_poster.jpg",
    backdrop_path: "/whiplash_bg.jpg",
    vote_average: 8.5,
    vote_count: 980000,
    genre_ids: [18, 10402],
    popularity: 210.0,
    release_date: "2014-10-15",
    is_bookmarked: false,
  },
];

export const MEDIA_COLLECTION: MediaCollection = {
  trending: TRENDING_MEDIA,
  feed: FEED_MEDIA,
};

export default MEDIA_COLLECTION;
