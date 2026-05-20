import { NovaLogo } from "./NovaLogo";
import { Instagram, Twitter, Youtube, Facebook, Mail, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const columns = [
  { title: "Browse", items: ["Trending", "Movies", "Series", "Collections", "New Releases"] },
  { title: "Account", items: ["Sign In", "My List", "Subscription", "Devices", "Profile"] },
  { title: "Company", items: ["About", "Press", "Careers", "Contact", "Partners"] },
];

const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Twitter, label: "Twitter" },
  { icon: Youtube, label: "YouTube" },
  { icon: Facebook, label: "Facebook" },
];

export const Footer = () => (
  <footer className="relative mt-24 overflow-hidden border-t border-border/60 bg-surface-sunken">
    {/* Ambient gradient */}
    <div
      className="pointer-events-none absolute inset-0 opacity-60"
      style={{ background: "var(--gradient-mesh)" }}
      aria-hidden
    />
    <div
      className="pointer-events-none absolute -top-px inset-x-0 h-px"
      style={{
        background:
          "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.6), hsl(var(--accent) / 0.6), transparent)",
      }}
      aria-hidden
    />

    {/* Newsletter band */}
    <div className="relative container-pro pt-14 sm:pt-20 pb-10">
      <div className="glass-card rounded-3xl p-6 sm:p-10 md:p-12 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12 shadow-elev">
        <div className="flex-1">
          <p className="text-[11px] uppercase tracking-[0.35em] text-accent font-semibold mb-3">
            The Reel
          </p>
          <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.05]">
            Stories worth <span className="text-gradient-primary">watching</span>,<br className="hidden sm:block" />
            delivered weekly.
          </h3>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-lg">
            Curated drops, hand-picked premieres, and behind-the-scenes notes from our editors.
          </p>
        </div>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 lg:min-w-[420px]"
        >
          <div className="relative flex-1">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="email"
              placeholder="you@cinema.com"
              className="h-12 pl-11 rounded-full bg-background/70 border-border/60"
            />
          </div>
          <Button className="h-12 rounded-full px-6 bg-gradient-primary text-primary-foreground border-0 shadow-glow font-semibold">
            Subscribe <ArrowUpRight className="ml-1 h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>

    {/* Main grid */}
    <div className="relative container-pro grid gap-10 sm:gap-12 grid-cols-2 md:grid-cols-5 pb-12">
      <div className="col-span-2">
        <NovaLogo size={42} wordmarkClassName="text-2xl" />
        <p className="mt-5 text-sm text-muted-foreground leading-relaxed max-w-sm">
          A premium streaming experience. The world's best films and series —
          beautifully curated, cinematically presented.
        </p>
        <div className="mt-6 flex items-center gap-2">
          {socials.map(({ icon: Icon, label }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-background/40 text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/10 transition-all"
            >
              <Icon className="h-[16px] w-[16px]" />
            </a>
          ))}
        </div>
      </div>

      {columns.map((col) => (
        <div key={col.title}>
          <h4 className="font-semibold mb-4 text-[11px] uppercase tracking-[0.25em] text-foreground/80">
            {col.title}
          </h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            {col.items.map((i) => (
              <li key={i}>
                <a
                  href="#"
                  className="inline-flex items-center gap-1 hover:text-foreground transition group"
                >
                  <span className="relative">
                    {i}
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-foreground/70 transition-all group-hover:w-full" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    {/* Bottom bar */}
    <div className="relative border-t border-border/60">
      <div className="container-pro py-6 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Nova Streaming — Crafted with obsession.</p>
        <div className="flex items-center gap-5">
          <a href="#" className="hover:text-foreground transition">Privacy</a>
          <a href="#" className="hover:text-foreground transition">Terms</a>
          <a href="#" className="hover:text-foreground transition">Cookies</a>
          <span className="hidden sm:inline opacity-60">·</span>
          <span className="hidden sm:inline">Streaming by VidAPI</span>
        </div>
      </div>
    </div>

    {/* Giant brand watermark */}
    <div
      aria-hidden
      className="pointer-events-none select-none absolute -bottom-6 sm:-bottom-10 inset-x-0 text-center font-display font-extrabold tracking-tighter leading-none text-foreground/[0.04] text-[22vw] sm:text-[18vw] md:text-[14vw]"
    >
      NOVA
    </div>
  </footer>
);
