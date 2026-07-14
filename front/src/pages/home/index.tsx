import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { MovieSection } from "./components/MovieSection";
import { CinemaSection } from "./components/CinemaSection";
import { TrendingBanner } from "./components/TrendingBanner";
import { Footer } from "./components/Footer";
import { useGetScreeningsHook } from "../admin/components/screenings/hooks/use-get-screenings-hook";
import type { Screening } from "../admin/components/types";
import { useGetMovies } from "../admin/components/hooks/use-get-movies";
import { useGetComingSoonMoviesHook } from "./hooks/use-get-upcoming-movies";
import { useGetMoviesByCountryHook } from "./hooks/use-get-movies-by-country";

export const Home = () => {
    const { data: nowPlaying, isLoading } = useGetScreeningsHook();
    const {data: movies, isFetching} = useGetMovies();
    const {data:upcomingMovies, isLoading: isLoadingMovie} = useGetComingSoonMoviesHook();
    
    const {data: armenianMovies, isLoading: isLoadingArmenianMovies} = useGetMoviesByCountryHook("Armenia");
    return (
        <div className="min-h-screen bg-[#09090B] text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <div className="mt-2">
        <MovieSection
          title="Now Playing"
          subtitle="In theatres right now"
          accentLabel="Live"
          movies={isLoading || !nowPlaying ? [] : nowPlaying.map((screening: Screening) => screening.movie)}
        />
        <TrendingBanner />
        <MovieSection
          title="Coming Soon"
          subtitle="Reserve your seat early"
          movies={!isLoadingMovie && upcomingMovies ? upcomingMovies : []}
          accentLabel="Upcoming"
          />
        <MovieSection
          title="Top Rated"
          subtitle="Critically acclaimed masterpieces"
          accentLabel="All Time"
          movies={!isFetching && movies ? movies : []}
        />
        <CinemaSection />
        <MovieSection
          title="Popular This Week"
          subtitle="Trending with our audience"
          accentLabel="Trending"
          movies={!isFetching && movies ? movies : []}
        />
        <MovieSection
          title="Armenian Movies"
          subtitle="Celebrate local cinema heritage"
          accentLabel="Armenia 🇦🇲"
          movies={!isLoadingArmenianMovies && armenianMovies ? armenianMovies : []}
        />
        <MovieSection
          title="Recommended For You"
          subtitle="Curated based on your taste"
          accentLabel="Just For You"
          movies={!isFetching && movies ? movies : []}
        />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
