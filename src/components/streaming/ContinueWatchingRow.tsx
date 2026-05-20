import { ChevronLeft, ChevronRight, X, Play } from "lucide-react";
import { useRef } from "react";
import type { MediaItem } from "@/data/catalog";
import { useWatchHistory, removeWatch, clearWatchHistory } from "@/lib/watchHistory";

interface Props {
  onPlay: (m: MediaItem) => void;
  onDetails: (m: MediaItem) => void;
}

export const ContinueWatchingRow = ({ onPlay, onDetails }: Props) => {
  const history = useWatchHistory();
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) =>
    ref.current?.scrollBy({ left: dir * (ref.current.clientWidth * 0.85), behavior: "smooth" });

  if (history.length === 0) return null;

  return (
    <section className="container-pro py-10 md:py-12">
      <div className="flex items-end justify-between mb-5 md:mb-6 gap-4">
        <div>
          <h2 className="font-display text-[26px] md:text-[34px] font-extrabold tracking-tight">
            Continue Watching
          </h2>
          <p className="text-sm text-muted-foreground mt-1.5">Pick up where you left off</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={clearWatchHistory}
            className="hidden sm:inline-flex h-10 px-4 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition"
          >
            Clear all
          </button>
          <div className="hidden md:flex gap-2">
            <button onClick={() => scroll(-1)} aria-label="Scroll left"
              className="grid h-10 w-10 place-items-center rounded-full glass-card hover:bg-secondary transition">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={() => scroll(1)} aria-label="Scroll right"
              className="grid h-10 w-10 place-items-center rounded-full glass-card hover:bg-secondary transition">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
      <div
        ref={ref}
        className="row-fade-edges flex gap-3 sm:gap-4 md:gap-5 overflow-x-auto scrollbar-hide pb-6 -mx-5 md:-mx-8 px-5 md:px-8 snap-x snap-mandatory"
      >
        {history.map((entry) => {
          const m = entry.item;
          return (
            <div key={m.id} className="snap-start pt-3 shrink-0">
              <div className="group relative w-[300px] sm:w-[340px] md:w-[380px] aspect-video rounded-xl overflow-hidden bg-secondary shadow-lg">
                {m.backdrop ? (
                  <img src={m.backdrop} alt={m.title} loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <button
                  onClick={(e) => { e.stopPropagation(); removeWatch(m.id); }}
                  aria-label="Remove from history"
                  className="absolute top-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 hover:bg-black/80 transition"
                >
                  <X className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onPlay(m)}
                  className="absolute inset-0 grid place-items-center"
                  aria-label={`Resume ${m.title}`}
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 text-black shadow-xl scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition">
                    <Play className="h-6 w-6 ml-0.5" fill="currentColor" />
                  </span>
                </button>
                {/* progress bar — visual cue (we don't track real progress yet) */}
                <div className="absolute bottom-0 inset-x-0 h-1 bg-white/15">
                  <div className="h-full bg-primary" style={{ width: "35%" }} />
                </div>
                <div className="absolute bottom-2 left-3 right-3 pb-1">
                  <h3 className="font-display font-bold text-white text-base truncate">{m.title}</h3>
                  <p className="text-[11px] text-white/70 mt-0.5">
                    {m.type === "tv" && entry.season
                      ? `S${entry.season} · E${entry.episode ?? 1}`
                      : `${m.year}${m.runtime ? ` · ${m.runtime}` : ""}`}
                    <button
                      onClick={(e) => { e.stopPropagation(); onDetails(m); }}
                      className="ml-2 underline-offset-2 hover:underline"
                    >Details</button>
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};