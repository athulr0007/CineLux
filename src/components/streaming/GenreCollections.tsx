import { ALL_GENRES } from "@/data/catalog";

interface Props {
  active: string;
  onSelect: (g: string) => void;
}

const palette: Record<string, { from: string; to: string; emoji: string }> = {
  Action: { from: "from-rose-600", to: "to-orange-500", emoji: "💥" },
  Adventure: { from: "from-amber-500", to: "to-yellow-600", emoji: "🗺️" },
  Animation: { from: "from-fuchsia-500", to: "to-pink-500", emoji: "🎨" },
  Comedy: { from: "from-yellow-400", to: "to-amber-500", emoji: "😂" },
  Crime: { from: "from-zinc-700", to: "to-zinc-900", emoji: "🕵️" },
  Drama: { from: "from-indigo-500", to: "to-violet-700", emoji: "🎭" },
  Fantasy: { from: "from-emerald-500", to: "to-teal-600", emoji: "🐉" },
  Horror: { from: "from-red-800", to: "to-zinc-900", emoji: "🩸" },
  Mystery: { from: "from-slate-600", to: "to-indigo-800", emoji: "🔍" },
  Romance: { from: "from-pink-500", to: "to-rose-600", emoji: "💞" },
  "Sci-Fi": { from: "from-cyan-500", to: "to-blue-700", emoji: "🚀" },
  Thriller: { from: "from-orange-600", to: "to-red-800", emoji: "⚡" },
  Documentary: { from: "from-emerald-600", to: "to-cyan-700", emoji: "🎬" },
};

export const GenreCollections = ({ active, onSelect }: Props) => {
  return (
    <section id="collections" className="container-pro py-12 md:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-7">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
            Curated · By Mood
          </p>
          <h2 className="font-display text-[28px] md:text-[36px] font-extrabold tracking-tight">
            Genre Collections
          </h2>
          <p className="text-sm text-muted-foreground mt-1.5">
            Hand-picked rabbit holes for every mood and moment.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
        <button
          onClick={() => onSelect("All")}
          className={`relative overflow-hidden rounded-2xl p-4 h-24 md:h-28 text-left font-display font-extrabold text-lg transition-all hover:scale-[1.04] hover:-translate-y-0.5
            ${active === "All" ? "ring-2 ring-primary shadow-glow" : "ring-1 ring-border/50"}
            bg-gradient-primary text-primary-foreground shadow-elev-sm`}
        >
          <span className="relative z-10 block">All</span>
          <span className="absolute -right-2 -bottom-3 text-6xl opacity-25 font-black">∞</span>
        </button>
        {ALL_GENRES.map((g) => {
          const p = palette[g];
          return (
            <button
              key={g}
              onClick={() => onSelect(g)}
              className={`relative overflow-hidden rounded-2xl p-4 h-24 md:h-28 text-left font-display font-extrabold text-lg text-white transition-all hover:scale-[1.04] hover:-translate-y-0.5
                ${active === g ? "ring-2 ring-primary shadow-glow" : "ring-1 ring-white/10"}
                bg-gradient-to-br ${p.from} ${p.to} shadow-elev-sm`}
            >
              <span className="relative z-10 block">{g}</span>
              <span className="absolute -right-1 -bottom-2 text-4xl md:text-5xl opacity-30">
                {p.emoji}
              </span>
              <span className="absolute inset-0 bg-gradient-to-br from-white/15 to-transparent opacity-50" />
            </button>
          );
        })}
      </div>
    </section>
  );
};
