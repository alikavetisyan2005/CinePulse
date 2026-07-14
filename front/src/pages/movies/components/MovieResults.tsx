import { motion, AnimatePresence } from "framer-motion";
import { Film, X } from "lucide-react";
import type { Movie } from "../../admin/components/types";
import { MovieGridCard } from "./MovieGridCard";
import { MovieListCard } from "./MovieListCard";
import { SkeletonCard } from "./SkeletonCard";

interface MovieResultsProps {
  filtered: Movie[];
  isLoading: boolean;
  viewMode: "grid" | "list";
  search: string;
  setSearch: (v: string) => void;
  setSelectedGenre: (v: string) => void;
}

export const MovieResults = ({
  filtered,
  isLoading,
  viewMode,
  search,
  setSearch,
  setSelectedGenre,
}: MovieResultsProps) => {
  return (
    <>
      {/* Results count */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-zinc-500">
          {isLoading ? (
            "Loading movies..."
          ) : (
            <>
              <span className="text-white font-semibold">{filtered.length}</span> movie
              {filtered.length !== 1 ? "s" : ""} found
            </>
          )}
        </p>
        {search && (
          <button
            onClick={() => setSearch("")}
            className="text-xs text-[#800517] hover:underline flex items-center gap-1"
          >
            <X size={11} /> Clear search
          </button>
        )}
      </div>

      {/* ── Movie Grid / List ── */}
      {isLoading ? (
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
              : "flex flex-col gap-3"
          }
        >
          {[...Array(12)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-24 text-center"
        >
          <div className="w-20 h-20 rounded-full bg-[#800517]/10 border border-[#800517]/20 flex items-center justify-center mb-6">
            <Film size={32} className="text-[#800517]" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No movies found</h3>
          <p className="text-sm text-zinc-500 max-w-[300px]">
            Try adjusting your search or filters to discover more films.
          </p>
          <button
            onClick={() => { setSearch(""); setSelectedGenre("All"); }}
            className="mt-6 px-6 py-2.5 bg-[#800517] hover:bg-[#a3162e] text-white text-sm font-semibold rounded-2xl transition-colors duration-200"
          >
            Reset Filters
          </button>
        </motion.div>
      ) : (
        <AnimatePresence mode="wait">
          {viewMode === "grid" ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
            >
              {filtered.map((movie, i) => (
                <MovieGridCard key={movie.id} movie={movie} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-3"
            >
              {filtered.map((movie, i) => (
                <MovieListCard key={movie.id} movie={movie} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </>
  );
};
