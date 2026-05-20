import { Search, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { NovaLogo } from "./NovaLogo";

interface Props {
  onSearch: () => void;
  onNav: (id: string) => void;
}

const links = [
  { id: "trending", label: "Trending" },
  { id: "movies", label: "Movies" },
  { id: "tv", label: "Series" },
  { id: "collections", label: "Collections" },
];

export const Navbar = ({ onSearch, onNav }: Props) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id: string) => { setOpen(false); onNav(id); };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled ? "glass py-2.5" : "bg-transparent py-4 md:py-5"
      )}
    >
      <div className="container-pro flex items-center gap-4 md:gap-8">
        <button
          onClick={() => handleNav("home")}
          className="group shrink-0 transition-transform hover:scale-[1.02] active:scale-95"
          aria-label="Nova home"
        >
          <NovaLogo size={36} wordmarkClassName="text-[19px] sm:text-xl" />
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => handleNav(l.id)}
              className="px-3.5 py-2 rounded-full text-[13px] font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-all"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex-1" />

        <button
          onClick={onSearch}
          aria-label="Search"
          className="hidden sm:flex items-center gap-2.5 h-10 pl-3.5 pr-10 rounded-full bg-secondary/60 hover:bg-secondary text-sm text-muted-foreground transition-all min-w-[200px] lg:min-w-[260px] border border-border/50"
        >
          <Search className="h-4 w-4" />
          <span className="text-[13px]">Search titles, genres…</span>
        </button>

        <button
          onClick={onSearch}
          aria-label="Search"
          className="sm:hidden grid h-10 w-10 place-items-center rounded-full hover:bg-secondary/70"
        >
          <Search className="h-[18px] w-[18px]" />
        </button>

        <ThemeToggle />

        <Button className="hidden md:inline-flex h-10 rounded-full px-5 bg-gradient-primary text-primary-foreground hover:opacity-95 border-0 shadow-glow font-semibold text-[13px]">
          Sign In
        </Button>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          className="md:hidden grid h-10 w-10 place-items-center rounded-full hover:bg-secondary/70"
        >
          {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass animate-slide-down border-t border-border/60 mt-2.5">
          <div className="container-pro py-4 flex flex-col gap-1">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => handleNav(l.id)}
                className="text-left px-4 py-3 rounded-xl font-display font-semibold text-lg hover:bg-secondary transition"
              >
                {l.label}
              </button>
            ))}
            <Button className="mt-3 h-11 rounded-full bg-gradient-primary text-primary-foreground border-0 shadow-glow font-semibold">
              Sign In
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
