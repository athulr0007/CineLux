import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import type { MediaItem } from "@/data/catalog";
import { fetchSearch, fetchTrending } from "@/lib/tmdb";
import { useQuery } from "@tanstack/react-query";
import { Search, Star, X, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

interface Props {
  open: boolean;
  onOpenChange: (b: boolean) => void;
  onSelect: (m: MediaItem) => void;
}

const SUGGESTIONS = ["Sci-Fi", "Drama", "Animation", "Thriller"];

export const SearchDialog = ({ open, onOpenChange, onSelect }: Props) => {
  const [q, setQ] = useState("");
  const [debounced, setDebounced] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setDebounced(q.trim()), 250);
    return () => clearTimeout(t);
  }, [q]);

  const { data: trending = [] } = useQuery({
    queryKey: ["trending"],
    queryFn: fetchTrending,
    staleTime: 1000 * 60 * 30,
  });
  const { data: searchResults = [], isFetching } = useQuery({
    queryKey: ["search", debounced],
    queryFn: () => fetchSearch(debounced),
    enabled: debounced.length > 0,
    staleTime: 1000 * 60 * 5,
  });
  const results: MediaItem[] = debounced ? searchResults.slice(0, 20) : trending.slice(0, 8);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden bg-card border-border/60 rounded-3xl">
        <VisuallyHidden>
          <DialogTitle>Search Nova</DialogTitle>
          <DialogDescription>Find titles, genres, and more.</DialogDescription>
        </VisuallyHidden>
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border/60">
          <Search className="h-5 w-5 text-muted-foreground shrink-0" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search titles, genres, anything…"
            className="flex-1 bg-transparent outline-none text-base md:text-lg placeholder:text-muted-foreground"
          />
          {q && (
            <button onClick={() => setQ("")} aria-label="Clear" className="grid h-7 w-7 place-items-center rounded-full bg-secondary hover:bg-muted">
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        {!q && (
          <div className="px-5 pt-4 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setQ(s)}
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-secondary hover:bg-muted transition"
              >{s}</button>
            ))}
          </div>
        )}
        <div className="max-h-[60vh] overflow-y-auto p-2.5">
          {debounced && isFetching && (
            <p className="p-10 text-center text-muted-foreground text-sm inline-flex items-center justify-center gap-2 w-full">
              <Loader2 className="h-4 w-4 animate-spin" /> Searching…
            </p>
          )}
          {!isFetching && results.length === 0 && (
            <p className="p-10 text-center text-muted-foreground text-sm">No matches. Try another title.</p>
          )}
          {results.map((m) => (
            <button
              key={m.id}
              onClick={() => { onSelect(m); onOpenChange(false); setQ(""); }}
              className="w-full flex items-center gap-4 p-2.5 rounded-2xl hover:bg-secondary transition text-left"
            >
              <img src={m.poster} alt="" className="h-16 w-12 object-cover rounded-lg shadow-elev-sm" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate text-[15px]">{m.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {m.type === "tv" ? "Series" : "Movie"} · {m.year} · {m.genres.slice(0,2).join(", ")}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs text-accent font-semibold shrink-0">
                <Star className="h-3 w-3 fill-current" /> {m.rating.toFixed(1)}
              </span>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};
