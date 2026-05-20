import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import type { MediaItem } from "@/data/catalog";
import { Button } from "@/components/ui/button";
import { Play, Plus, Star, Calendar, Clock, Share2 } from "lucide-react";

interface Props {
  item: MediaItem | null;
  open: boolean;
  onOpenChange: (b: boolean) => void;
  onPlay: (m: MediaItem) => void;
}

export const DetailsDialog = ({ item, open, onOpenChange, onPlay }: Props) => {
  if (!item) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden bg-card border-border/60 rounded-3xl">
        <VisuallyHidden>
          <DialogTitle>{item.title}</DialogTitle>
          <DialogDescription>{item.overview}</DialogDescription>
        </VisuallyHidden>
        <div className="relative h-56 sm:h-72 md:h-80 w-full">
          <img src={item.backdrop} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
          <div className="absolute inset-0 grain pointer-events-none" />
        </div>
        <div className="px-6 md:px-8 pb-7 md:pb-8 -mt-20 relative">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent mb-2">
            {item.type === "tv" ? "Series" : "Feature Film"}
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight">{item.title}</h2>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-accent/15 text-accent px-2 py-0.5 font-semibold">
              <Star className="h-3 w-3 fill-current" /> {item.rating.toFixed(1)}
            </span>
            <span className="inline-flex items-center gap-1 text-muted-foreground"><Calendar className="h-3.5 w-3.5" />{item.year}</span>
            {item.runtime && <span className="inline-flex items-center gap-1 text-muted-foreground"><Clock className="h-3.5 w-3.5" />{item.runtime}</span>}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {item.genres.map((g) => (
              <span key={g} className="rounded-full border border-border bg-secondary/50 px-2.5 py-0.5 text-[11px] font-medium">{g}</span>
            ))}
          </div>
          <p className="mt-5 text-foreground/80 leading-relaxed text-[15px]">{item.overview}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Button
              size="lg"
              onClick={() => onPlay(item)}
              className="rounded-full px-6 h-12 bg-gradient-primary text-primary-foreground hover:opacity-95 border-0 shadow-glow font-semibold"
            >
              <Play className="mr-2 h-4 w-4 fill-current" /> Play
            </Button>
            <Button size="lg" variant="secondary" className="rounded-full px-6 h-12 font-semibold">
              <Plus className="mr-2 h-4 w-4" /> My List
            </Button>
            <Button size="lg" variant="ghost" className="rounded-full px-4 h-12">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
