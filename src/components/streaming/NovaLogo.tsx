import { cn } from "@/lib/utils";

interface Props {
  size?: number;
  showWordmark?: boolean;
  className?: string;
  wordmarkClassName?: string;
  animated?: boolean;
}

/**
 * Premium Nova mark — custom monogram with a crescent + star,
 * gradient stroke, inner gloss, and a subtle rotating aura ring.
 */
export const NovaLogo = ({
  size = 36,
  showWordmark = true,
  className,
  wordmarkClassName,
  animated = true,
}: Props) => {
  return (
    <div className={cn("flex items-center gap-2.5 select-none", className)}>
      <span
        className="relative inline-grid place-items-center shrink-0"
        style={{ width: size, height: size }}
      >
        {/* Aura ring */}
        <span
          className={cn(
            "absolute inset-[-3px] rounded-[14px] opacity-70 blur-[6px]",
            animated && "animate-pulse-slow"
          )}
          style={{ background: "var(--gradient-primary)" }}
          aria-hidden
        />
        <svg
          viewBox="0 0 48 48"
          width={size}
          height={size}
          className="relative z-10 drop-shadow-[0_4px_14px_hsl(var(--primary)/0.45)]"
          aria-hidden
        >
          <defs>
            <linearGradient id="nova-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--primary-glow))" />
            </linearGradient>
            <linearGradient id="nova-mark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary-foreground))" />
              <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
            <linearGradient id="nova-gloss" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.55" />
              <stop offset="60%" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Rounded squircle background */}
          <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#nova-bg)" />
          {/* Top gloss */}
          <rect x="2" y="2" width="44" height="22" rx="13" fill="url(#nova-gloss)" />
          {/* Stylised N mark */}
          <path
            d="M14 34 V14 L34 34 V14"
            stroke="url(#nova-mark)"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Spark / star */}
          <circle cx="36" cy="13" r="2.2" fill="hsl(var(--accent))" />
          <circle cx="36" cy="13" r="3.6" fill="hsl(var(--accent))" opacity="0.35" />
        </svg>
      </span>

      {showWordmark && (
        <span
          className={cn(
            "font-display font-extrabold tracking-tight leading-none",
            wordmarkClassName ?? "text-xl"
          )}
        >
          <span className="text-foreground">No</span>
          <span className="text-gradient-primary">v</span>
          <span className="text-foreground">a</span>
          <span
            className="ml-0.5 inline-block align-top text-accent"
            style={{ fontSize: "0.5em", transform: "translateY(-0.4em)" }}
          >
            ★
          </span>
        </span>
      )}
    </div>
  );
};