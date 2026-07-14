import { motion } from "framer-motion";
import {
  Trash2,
  Film,
  CalendarDays,
  Globe,
  MapPin,
  Clock3,
} from "lucide-react";
import { useGetMovies } from "../hooks/use-get-movies";
import notAvailable from "../../../../assets/crossed-image-icon-picture-not-available-delete-picture-symbol-free-vector.jpg";
import { useDeleteMovieHook } from "../hooks/use-delete-movie";
import { Skeleton } from "../Skeleton";

export const Movies = () => {
  const { data: movies, isLoading } = useGetMovies();
  const { mutate: deleteMovie } = useDeleteMovieHook();

  const handleRemove = (movieId: number) => {
    deleteMovie(movieId);
  };

  return (
    <div className="min-h-full py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="max-w-6xl mx-auto space-y-6"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-300 border border-white/10">
              <Film size={16} />
              Movies
            </span>
            <h1 className="mt-4 text-3xl font-extrabold text-white tracking-tight">
              All movies
            </h1>
            <p className="max-w-2xl text-sm text-zinc-400 mt-2">
              Review your catalogue and remove titles with the same polished
              admin styling used elsewhere.
            </p>
          </div>
        </div>

        {isLoading ? (
          <Skeleton type="movie" count={4} />
        ) : movies?.length ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {movies.map((movie) => (
              <div
                key={movie.id}
                className="glass-card p-5 border border-white/10 rounded-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-[120px] max-w-[160px] overflow-hidden rounded-3xl border border-white/10 bg-[#0d111a] shadow-[inset_0_0_18px_rgba(0,0,0,0.1)]">
                    <img
                      src={movie.posterUrl || notAvailable}
                      alt={`${movie.title} poster`}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = notAvailable;
                      }}
                    />
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#f8f3f8]/90">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#800517]/10 text-[#ffdde0] border border-[#800517]/15">
                        #{movie.id}
                      </span>
                      <span className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                        Movie
                      </span>
                    </div>
                    <h2 className="text-xl font-semibold text-white tracking-tight">
                      {movie.title}
                    </h2>
                    <p className="text-sm text-zinc-400 leading-6">
                      {movie.description || "No description available."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemove(movie.id)}
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#800517]/25 bg-[#800517]/10 px-4 py-2 text-sm font-semibold text-[#ffdde0] transition-all duration-200 hover:bg-[#800517]/20 hover:border-[#800517]/40"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>

                <div className="mt-5 grid gap-3 text-sm text-zinc-400 sm:grid-cols-2">
                  <div className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2 border border-white/10">
                    <Clock3 size={16} className="text-[#a8a8b3]" />
                    <span>{movie.duration} min</span>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2 border border-white/10">
                    <CalendarDays size={16} className="text-[#a8a8b3]" />
                    <span>
                      {new Date(movie.releaseDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2 border border-white/10">
                    <Globe size={16} className="text-[#a8a8b3]" />
                    <span>{movie.language || "Unknown"}</span>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2 border border-white/10">
                    <MapPin size={16} className="text-[#a8a8b3]" />
                    <span>{movie.country || "Unknown"}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card p-8 rounded-[24px] border border-white/10 text-center text-zinc-400">
            No movies available yet.
          </div>
        )}
      </motion.div>
    </div>
  );
};
