import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/streaming/Navbar";
import { Hero } from "@/components/streaming/Hero";
import { MediaRow } from "@/components/streaming/MediaRow";
import { GenreCollections } from "@/components/streaming/GenreCollections";
import { SearchDialog } from "@/components/streaming/SearchDialog";
import { PlayerDialog } from "@/components/streaming/PlayerDialog";
import { DetailsDialog } from "@/components/streaming/DetailsDialog";
import { Footer } from "@/components/streaming/Footer";
import { SplashScreen } from "@/components/streaming/SplashScreen";
import { ContinueWatchingRow } from "@/components/streaming/ContinueWatchingRow";
import type { MediaItem } from "@/data/catalog";
import {
  fetchTrending, fetchNewReleases, fetchTopRated,
  fetchPopularMovies, fetchPopularTv, fetchByGenre,
} from "@/lib/tmdb";

const Index = () => {
  const [active, setActive] = useState<MediaItem | null>(null);
  const [playOpen, setPlayOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [genre, setGenre] = useState("All");

  const stale = 1000 * 60 * 30;
  const { data: trending = [] } = useQuery({ queryKey: ["trending"], queryFn: fetchTrending, staleTime: stale });
  const { data: newReleases = [] } = useQuery({ queryKey: ["new"], queryFn: fetchNewReleases, staleTime: stale });
  const { data: topRated = [] } = useQuery({ queryKey: ["top"], queryFn: fetchTopRated, staleTime: stale });
  const { data: movies = [] } = useQuery({ queryKey: ["movies"], queryFn: fetchPopularMovies, staleTime: stale });
  const { data: shows = [] } = useQuery({ queryKey: ["tv"], queryFn: fetchPopularTv, staleTime: stale });
  const { data: genreData = [] } = useQuery({
    queryKey: ["genre", genre],
    queryFn: () => (genre === "All" ? Promise.resolve([]) : fetchByGenre(genre)),
    enabled: genre !== "All",
    staleTime: stale,
  });
  const genreItems = useMemo(() => {
    if (genre === "All") {
      const seen = new Set<string>();
      return [...trending, ...movies, ...shows, ...newReleases, ...topRated]
        .filter((m) => (seen.has(m.id) ? false : (seen.add(m.id), true)));
    }
    return genreData;
  }, [genre, genreData, trending, movies, shows, newReleases, topRated]);

  const onPlay = (m: MediaItem) => { setActive(m); setDetailsOpen(false); setPlayOpen(true); };
  const onDetails = (m: MediaItem) => { setActive(m); setDetailsOpen(true); };

  const onNav = (id: string) => {
    if (id === "home") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <SplashScreen />
      {/* Ambient mesh background */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-100"
        style={{ background: "var(--gradient-mesh)" }}
        aria-hidden
      />
      <div className="relative z-10">
        <Navbar onSearch={() => setSearchOpen(true)} onNav={onNav} />
        <main>
          <Hero items={trending.slice(0, 5)} onPlay={onPlay} onDetails={onDetails} />

          <ContinueWatchingRow onPlay={onPlay} onDetails={onDetails} />

          <div id="trending" />
          <MediaRow
            title="Trending This Week"
            subtitle="What everyone is watching right now"
            items={trending}
            onPlay={onPlay}
            onDetails={onDetails}
            numbered
          />

          <MediaRow
            title="New Releases"
            subtitle="Fresh from the studios"
            items={newReleases}
            onPlay={onPlay}
            onDetails={onDetails}
          />

          <GenreCollections active={genre} onSelect={setGenre} />
          <MediaRow
            title={genre === "All" ? "Browse the Vault" : `Best of ${genre}`}
            subtitle={genre === "All" ? "Everything in our library" : `Top picks tagged "${genre}"`}
            items={genreItems}
            onPlay={onPlay}
            onDetails={onDetails}
          />

          <div id="movies" />
          <MediaRow title="Featured Movies" subtitle="Editor's selection of unmissable films" items={movies} onPlay={onPlay} onDetails={onDetails} />

          <div id="tv" />
          <MediaRow title="Series You'll Love" subtitle="Binge-worthy stories worth your time" items={shows} onPlay={onPlay} onDetails={onDetails} />

          <MediaRow title="Critically Acclaimed" subtitle="The all-time greats" items={topRated} onPlay={onPlay} onDetails={onDetails} />
        </main>

        <Footer />
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} onSelect={onDetails} />
      <DetailsDialog item={active} open={detailsOpen} onOpenChange={setDetailsOpen} onPlay={onPlay} />
      <PlayerDialog item={active} open={playOpen} onOpenChange={setPlayOpen} />
    </div>
  );
};

export default Index;
