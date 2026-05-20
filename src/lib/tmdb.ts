import type { MediaItem, MediaType } from "@/data/catalog";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;
const BASE = `${SUPABASE_URL}/functions/v1/tmdb`;
const IMG = (p?: string | null, size: "w342" | "w500" | "w780" | "w1280" | "original" = "w500") =>
  p ? `https://image.tmdb.org/t/p/${size}${p}` : "";

// TMDB genre id ↔ our display name
export const GENRE_MAP: Record<string, number> = {
  Action: 28, Adventure: 12, Animation: 16, Comedy: 35, Crime: 80,
  Drama: 18, Fantasy: 14, Horror: 27, Mystery: 9648, Romance: 10749,
  "Sci-Fi": 878, Thriller: 53, Documentary: 99,
};
const ID_TO_GENRE: Record<number, string> = Object.entries(GENRE_MAP).reduce(
  (a, [n, id]) => ((a[id as number] = n), a), {} as Record<number, string>
);
// TV-specific overlaps
ID_TO_GENRE[10765] = "Sci-Fi"; // Sci-Fi & Fantasy
ID_TO_GENRE[10759] = "Action"; // Action & Adventure
ID_TO_GENRE[10762] = "Animation"; // Kids

async function tmdb<T = any>(path: string, params: Record<string, string | number> = {}): Promise<T> {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => qs.set(k, String(v)));
  const url = `${BASE}/${path}${qs.toString() ? `?${qs.toString()}` : ""}`;
  const res = await fetch(url, {
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
  });
  if (!res.ok) throw new Error(`TMDB ${path} ${res.status}`);
  return res.json();
}

interface TmdbItem {
  id: number;
  title?: string; name?: string;
  release_date?: string; first_air_date?: string;
  vote_average?: number;
  genre_ids?: number[];
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  media_type?: "movie" | "tv" | "person";
}

const mapItem = (it: TmdbItem, fallbackType?: MediaType): MediaItem | null => {
  const type: MediaType = (it.media_type === "tv" || it.media_type === "movie")
    ? it.media_type
    : (fallbackType ?? (it.first_air_date ? "tv" : "movie"));
  const title = it.title || it.name || "";
  const date = it.release_date || it.first_air_date || "";
  if (!title || !it.poster_path) return null;
  return {
    id: String(it.id),
    type,
    title,
    year: date ? Number(date.slice(0, 4)) : 0,
    rating: it.vote_average ?? 0,
    genres: (it.genre_ids || []).map((g) => ID_TO_GENRE[g]).filter(Boolean) as string[],
    overview: it.overview || "",
    poster: IMG(it.poster_path, "w500"),
    backdrop: IMG(it.backdrop_path, "original"),
  };
};

const mapList = (data: { results?: TmdbItem[] }, fallbackType?: MediaType): MediaItem[] =>
  (data.results || []).map((r) => mapItem(r, fallbackType)).filter(Boolean) as MediaItem[];

// Fetch multiple pages and dedupe
async function paged(path: string, fallbackType?: MediaType, pages = 2, extra: Record<string, string | number> = {}): Promise<MediaItem[]> {
  const all = await Promise.all(
    Array.from({ length: pages }, (_, i) => tmdb(path, { page: i + 1, ...extra }))
  );
  const seen = new Set<string>();
  const out: MediaItem[] = [];
  for (const data of all) {
    for (const m of mapList(data, fallbackType)) {
      if (!seen.has(m.id)) { seen.add(m.id); out.push(m); }
    }
  }
  return out;
}

export const fetchTrending = () => paged("trending/all/week", undefined, 2);
export const fetchNewReleases = () => paged("movie/now_playing", "movie", 2);
export const fetchTopRated = () => paged("movie/top_rated", "movie", 2);
export const fetchPopularMovies = () => paged("movie/popular", "movie", 3);
export const fetchPopularTv = () => paged("tv/popular", "tv", 3);

export const fetchByGenre = async (genre: string): Promise<MediaItem[]> => {
  const id = GENRE_MAP[genre];
  if (!id) return [];
  return paged("discover/movie", "movie", 2, { with_genres: id, sort_by: "popularity.desc" });
};

export const fetchSearch = async (q: string): Promise<MediaItem[]> => {
  if (!q.trim()) return [];
  const data = await tmdb<{ results?: TmdbItem[] }>("search/multi", { query: q, include_adult: "false" });
  return (data.results || [])
    .filter((r) => r.media_type === "movie" || r.media_type === "tv")
    .map((r) => mapItem(r))
    .filter(Boolean) as MediaItem[];
};

// Detail fetch (for trailer + runtime) — used by player/details
export const fetchDetails = async (item: MediaItem): Promise<{ runtime?: string; trailerYoutubeId?: string }> => {
  const data = await tmdb<any>(`${item.type}/${item.id}`, { append_to_response: "videos" });
  let runtime: string | undefined;
  if (item.type === "movie" && data.runtime) {
    const h = Math.floor(data.runtime / 60), m = data.runtime % 60;
    runtime = h > 0 ? `${h}h ${m}m` : `${m}m`;
  } else if (item.type === "tv" && data.number_of_seasons) {
    runtime = `${data.number_of_seasons} Season${data.number_of_seasons > 1 ? "s" : ""}`;
  }
  const yt = (data.videos?.results || []).find(
    (v: any) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")
  );
  return { runtime, trailerYoutubeId: yt?.key };
};
