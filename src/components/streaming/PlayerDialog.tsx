import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import type { MediaItem } from "@/data/catalog";
import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { recordWatch } from "@/lib/watchHistory";

interface Props {
  item: MediaItem | null;
  open: boolean;
  onOpenChange: (b: boolean) => void;
}

const VAPI = "https://vaplayer.ru/embed";

export const PlayerDialog = ({ item, open, onOpenChange }: Props) => {
  const [season, setSeason] = useState(1);
  const [episode, setEpisode] = useState(1);

  useEffect(() => { setSeason(1); setEpisode(1); }, [item?.id]);

  useEffect(() => {
    if (open && item) {
      recordWatch(item, item.type === "tv" ? season : undefined, item.type === "tv" ? episode : undefined);
    }
  }, [open, item, season, episode]);

  if (!item) return null;

  const src =
    item.type === "movie"
      ? `${VAPI}/movie/${item.id}`
      : `${VAPI}/tv/${item.id}/${season}/${episode}`;

  const Step = ({ value, set, label }: { value: number; set: (n: number) => void; label: string }) => (
    <div className="flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur p-1">
      <span className="text-[11px] font-bold text-white/70 px-2 uppercase tracking-wider">{label}</span>
      <button
        onClick={() => set(Math.max(1, value - 1))}
        className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/15 text-white"
        aria-label={`Decrease ${label}`}
      ><Minus className="h-3 w-3" /></button>
      <span className="min-w-[1.5ch] text-center text-sm font-bold text-white tabular-nums">{value}</span>
      <button
        onClick={() => set(value + 1)}
        className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/15 text-white"
        aria-label={`Increase ${label}`}
      ><Plus className="h-3 w-3" /></button>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[min(96vw,1200px)] p-0 overflow-hidden bg-black border-0 rounded-2xl">
        <VisuallyHidden>
          <DialogTitle>{item.title}</DialogTitle>
          <DialogDescription>Now playing {item.title}</DialogDescription>
        </VisuallyHidden>
        <div className="aspect-video w-full bg-black">
          <iframe
            key={src}
            src={src}
            title={item.title}
            allowFullScreen
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            className="h-full w-full border-0"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 bg-gradient-to-b from-zinc-950 to-black">
          <div className="min-w-0">
            <h3 className="font-display font-extrabold text-lg text-white truncate">{item.title}</h3>
            <p className="text-xs text-white/60 mt-0.5">
              {item.type === "tv" ? `Season ${season} · Episode ${episode}` : `${item.year} · ${item.runtime ?? ""}`}
            </p>
          </div>
          {item.type === "tv" && (
            <div className="flex items-center gap-2">
              <Step value={season} set={setSeason} label="S" />
              <Step value={episode} set={setEpisode} label="E" />
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
