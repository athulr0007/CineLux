import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import type { MediaItem } from "@/data/catalog";
import { MediaCard } from "./MediaCard";

interface Props {
  title: string;
  subtitle?: string;
  items: MediaItem[];
  onPlay: (m: MediaItem) => void;
  onDetails: (m: MediaItem) => void;
  numbered?: boolean;
}

export const MediaRow = ({ title, subtitle, items, onPlay, onDetails, numbered }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    ref.current?.scrollBy({ left: dir * (ref.current.clientWidth * 0.85), behavior: "smooth" });
  };

  if (items.length === 0) return null;

  return (
    <section className="container-pro py-10 md:py-12">
      <div className="flex items-end justify-between mb-5 md:mb-6 gap-4">
        <div>
          <h2 className="font-display text-[26px] md:text-[34px] font-extrabold tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-1.5">{subtitle}</p>
          )}
        </div>
        <div className="hidden md:flex gap-2 shrink-0">
          <button
            onClick={() => scroll(-1)}
            aria-label="Scroll left"
            className="grid h-10 w-10 place-items-center rounded-full glass-card hover:bg-secondary transition"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scroll(1)}
            aria-label="Scroll right"
            className="grid h-10 w-10 place-items-center rounded-full glass-card hover:bg-secondary transition"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div
        ref={ref}
        className="row-fade-edges flex gap-3 sm:gap-4 md:gap-5 overflow-x-auto scrollbar-hide pb-6 -mx-5 md:-mx-8 px-5 md:px-8 snap-x snap-mandatory"
      >
        {items.map((item, idx) => (
          <div key={item.id} className="snap-start pt-3">
            <MediaCard
              item={item}
              onPlay={onPlay}
              onDetails={onDetails}
              rank={numbered ? idx + 1 : undefined}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
