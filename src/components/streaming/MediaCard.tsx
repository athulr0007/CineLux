import { Play, Plus, Star } from "lucide-react";
import type { MediaItem } from "@/data/catalog";

interface Props {
  item: MediaItem;
  onPlay: (m: MediaItem) => void;
  onDetails: (m: MediaItem) => void;
  rank?: number;
}

export const MediaCard = ({ item, onPlay, onDetails, rank }: Props) => {
  return (
    <div
      className="group relative w-[150px] sm:w-[170px] md:w-[200px] lg:w-[220px] shrink-0 cursor-pointer hover-lift"
      onClick={() => onDetails(item)}
    >
      <div className="relative overflow-hidden rounded-2xl bg-surface-elevated shadow-elev-sm aspect-[2/3] ring-1 ring-border/40 group-hover:ring-primary/40 transition-all duration-500">
        <img
          src={item.poster}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {rank !== undefined && (
          <div className="absolute -left-2 -top-2 grid h-10 w-10 place-items-center rounded-xl bg-gradient-gold text-accent-foreground font-display font-extrabold text-lg shadow-elev rotate-[-6deg]">
            {rank}
          </div>
        )}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-md bg-background/85 backdrop-blur px-1.5 py-0.5 text-[10.5px] font-bold tracking-tight">
          <Star className="h-2.5 w-2.5 fill-accent text-accent" /> {item.rating.toFixed(1)}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 to-transparent" />
          <div className="relative flex gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); onPlay(item); }}
              aria-label="Play"
              className="grid h-9 w-9 place-items-center rounded-full bg-white text-black hover:scale-110 transition-transform shadow-lg"
            >
              <Play className="h-4 w-4 fill-current ml-0.5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDetails(item); }}
              aria-label="More"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur border border-white/30 text-white hover:bg-white/25 transition"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
      <div className="px-1 pt-3">
        <h3 className="text-[13.5px] font-semibold line-clamp-1 tracking-tight">{item.title}</h3>
        <p className="text-[11.5px] text-muted-foreground mt-0.5 tracking-wide">
          {item.year} · {item.genres[0]}
        </p>
      </div>
    </div>
  );
};
