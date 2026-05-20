import { Play, Info, Star, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { MediaItem } from "@/data/catalog";
import { useEffect, useRef, useState } from "react";

interface Props {
  items: MediaItem[];
  onPlay: (m: MediaItem) => void;
  onDetails: (m: MediaItem) => void;
}

export const Hero = ({ items, onPlay, onDetails }: Props) => {
  const [index, setIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(
      () => setIndex((p) => (p + 1) % items.length),
      8000
    );
    return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
  }, [items.length]);

  const m = items[index];
  if (!m) return null;

  return (
    <section className="relative h-[100svh] min-h-[640px] max-h-[900px] w-full overflow-hidden">
      {/* Backdrops */}
      {items.map((item, i) => (
        <div
          key={item.id}
          className="absolute inset-0 transition-opacity duration-1000 ease-out"
          style={{ opacity: i === index ? 1 : 0 }}
          aria-hidden={i !== index}
        >
          <img
            src={item.backdrop}
            alt=""
            className={`h-full w-full object-cover ${i === index ? "animate-ken-burns" : ""}`}
            loading={i === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-hero-side pointer-events-none" />
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* Content */}
      <div className="container-pro relative z-10 flex h-full items-end pb-16 md:pb-20 md:items-center">
        <div key={m.id} className="max-w-2xl animate-fade-up">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full glass-card px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-foreground/80">Featured {m.type === "tv" ? "Series" : "Film"}</span>
          </div>

          <h1 className="font-display text-[44px] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[88px] font-extrabold tracking-tight">
            {m.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] md:text-sm text-foreground/75">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-accent/15 text-accent px-2 py-0.5 font-semibold">
              <Star className="h-3 w-3 fill-current" /> {m.rating.toFixed(1)}
            </span>
            <span className="text-muted-foreground">{m.year}</span>
            {m.runtime && <><span className="text-muted-foreground/50">·</span><span className="text-muted-foreground">{m.runtime}</span></>}
            <span className="text-muted-foreground/50">·</span>
            <span className="text-muted-foreground">{m.genres.slice(0, 3).join(" · ")}</span>
          </div>

          <p className="mt-5 max-w-xl text-[15px] md:text-lg leading-relaxed text-foreground/80 line-clamp-3 md:line-clamp-4">
            {m.overview}
          </p>

          <div className="mt-7 md:mt-8 flex flex-wrap gap-3">
            <Button
              size="lg"
              onClick={() => onPlay(m)}
              className="rounded-full px-7 h-12 md:h-13 bg-gradient-primary text-primary-foreground hover:opacity-95 border-0 shadow-glow font-semibold text-[15px]"
            >
              <Play className="mr-2 h-5 w-5 fill-current" /> Play Now
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => onDetails(m)}
              className="rounded-full px-7 h-12 md:h-13 glass-card hover:bg-secondary font-semibold text-[15px]"
            >
              <Info className="mr-2 h-5 w-5" /> More Info
            </Button>
          </div>
        </div>

        {/* Right rail controls */}
        <div className="absolute right-5 md:right-10 bottom-24 md:bottom-auto md:top-1/2 md:-translate-y-1/2 flex flex-col items-center gap-4">
          <button
            onClick={() => setMuted((v) => !v)}
            aria-label={muted ? "Unmute" : "Mute"}
            className="hidden md:grid h-10 w-10 place-items-center rounded-full glass-card text-foreground/80 hover:text-foreground transition"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <div className="flex md:flex-col gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Slide ${i + 1}`}
                className={`rounded-full transition-all ${i === index ? "bg-primary shadow-glow w-8 h-1.5 md:w-1.5 md:h-8" : "bg-foreground/30 hover:bg-foreground/50 w-1.5 h-1.5 md:w-1.5 md:h-1.5"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
