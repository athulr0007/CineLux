import { useEffect, useState } from "react";
import { NovaLogo } from "./NovaLogo";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "nova-splash-seen";

export const SplashScreen = () => {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    return !sessionStorage.getItem(STORAGE_KEY);
  });
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem(STORAGE_KEY, "1");
    const t1 = setTimeout(() => setLeaving(true), 1800);
    const t2 = setTimeout(() => setShow(false), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [show]);

  if (!show) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] grid place-items-center bg-background overflow-hidden",
        leaving && "animate-splash-out pointer-events-none"
      )}
      aria-hidden
    >
      {/* Ambient gradient */}
      <div
        className="absolute inset-0 opacity-90"
        style={{ background: "var(--gradient-mesh)" }}
      />
      {/* Sweep beam */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-x-1/2 top-1/2 h-[60vh] -translate-y-1/2 rotate-[18deg] bg-[linear-gradient(90deg,transparent,hsl(var(--primary)/0.15),transparent)] animate-splash-sweep" />
      </div>

      <div className="relative flex flex-col items-center gap-6 px-6">
        <div className="animate-splash-pop">
          <NovaLogo size={84} showWordmark={false} />
        </div>
        <div className="overflow-hidden">
          <div className="animate-splash-rise font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            <span className="text-foreground">No</span>
            <span className="text-gradient-primary">v</span>
            <span className="text-foreground">a</span>
            <span className="ml-1 text-accent align-top text-xl sm:text-2xl">★</span>
          </div>
        </div>
        <div className="overflow-hidden">
          <p className="animate-splash-rise-2 text-xs sm:text-sm uppercase tracking-[0.4em] text-muted-foreground">
            A Premium Streaming Experience
          </p>
        </div>
        <div className="mt-3 h-[2px] w-40 sm:w-56 overflow-hidden rounded-full bg-border/60">
          <div className="h-full w-full origin-left animate-splash-bar bg-gradient-primary" />
        </div>
      </div>
    </div>
  );
};