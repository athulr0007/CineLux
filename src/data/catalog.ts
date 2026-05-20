export type MediaType = "movie" | "tv";

export interface MediaItem {
  id: string;            // tmdb id as string
  type: MediaType;
  title: string;
  year: number;
  rating: number;        // 0 - 10
  runtime?: string;      // "2h 28m" or "1 Season"
  genres: string[];
  overview: string;
  poster: string;
  backdrop: string;
  logo?: string;
  trailerYoutubeId?: string;
}

export const ALL_GENRES = [
  "Action", "Adventure", "Animation", "Comedy", "Crime", "Drama",
  "Fantasy", "Horror", "Mystery", "Romance", "Sci-Fi", "Thriller", "Documentary",
] as const;
