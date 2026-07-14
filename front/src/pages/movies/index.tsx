import { useState, useMemo } from "react";
import { Navbar } from "../home/components/Navbar";
import { Footer } from "../home/components/Footer";
import { useGetMovies } from "../admin/components/hooks/use-get-movies";
import { useGetComingSoonMoviesHook } from "../home/hooks/use-get-upcoming-movies";
import type { Movie, Screening } from "../admin/components/types";
import { useGetScreeningsHook } from "../admin/components/screenings/hooks/use-get-screenings-hook";
import { MoviesHeroSection } from "./components/MoviesHeroSection";
import { MovieFilterBar } from "./components/MovieFilterBar";
import { MovieResults } from "./components/MovieResults";

export const MovieList = () => {
  const { data: allMovies, isFetching } = useGetMovies();
  const { data: comingSoon, isLoading: isLoadingUpcoming } = useGetComingSoonMoviesHook();
  const {data: nowPlaying, isLoading: isLoadingNowPlayings} = useGetScreeningsHook();

  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [sortBy, setSortBy] = useState("rating-desc");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "nowplaying" | "upcoming">("all");

  const sourceMovies: Movie[] = useMemo(() => {
  if (activeTab === "upcoming") {
    return !isLoadingUpcoming && comingSoon ? comingSoon : [];
  }
  if (activeTab === "nowplaying") {
    if (isLoadingNowPlayings || !nowPlaying) return [];
    const movies = nowPlaying.map((screening: Screening) => screening.movie);
    return Array.from(new Map(movies.map((m: Movie) => [m.id, m])).values());
  }
  return !isFetching && allMovies ? allMovies : [];
}, [activeTab, allMovies, comingSoon, isFetching, isLoadingUpcoming, nowPlaying, isLoadingNowPlayings]);

  const filtered = useMemo(() => {
    let list = [...sourceMovies];
    if (search.trim()) {
      list = list.filter((m) => m.title.toLowerCase().includes(search.toLowerCase()));
    }
    switch (sortBy) {
      case "rating-asc":
        list.sort((a, b) => (a.ratingAvg ?? 0) - (b.ratingAvg ?? 0));
        break;
      case "rating-desc":
        list.sort((a, b) => (b.ratingAvg ?? 0) - (a.ratingAvg ?? 0));
        break;
      case "date-desc":
        list.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
        break;
      case "date-asc":
        list.sort((a, b) => new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime());
        break;
      case "alpha-asc":
        list.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }
    return list;
  }, [sourceMovies, search, sortBy]);

  const isLoading = isFetching || isLoadingUpcoming;

  return (
    <div className="min-h-screen bg-[#09090B] text-white overflow-x-hidden">
      <Navbar />
      <MoviesHeroSection totalMovies={allMovies?.length} comingSoonCount={comingSoon?.length} />
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-10">
        <MovieFilterBar
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
          viewMode={viewMode}
          setViewMode={setViewMode}
          filterOpen={filterOpen}
          setFilterOpen={setFilterOpen}
          selectedGenre={selectedGenre}
          setSelectedGenre={setSelectedGenre}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <MovieResults
          filtered={filtered}
          isLoading={isLoading}
          viewMode={viewMode}
          search={search}
          setSearch={setSearch}
          setSelectedGenre={setSelectedGenre}
        />
      </div>
      <Footer />
    </div>
  );
};

export default MovieList;
