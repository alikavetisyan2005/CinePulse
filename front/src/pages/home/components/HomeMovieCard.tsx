import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Clock, Ticket } from "lucide-react";
import type { Movie } from "../../admin/components/types";
import { MovieDetailsModal } from "../../movies/components/MovieDetailsModal";
import { useMovieStore } from "../../../store/store";
import { FavoriteButton } from "../../favorites/components/heart";
import { getMyFavorites } from "../../favorites/hooks/use-get-my-favorites-hook";
import { useQuery } from "@tanstack/react-query";

type MovieCardProps = {
  movie: Movie;
  index?: number;
};

export const HomeMovieCard = ({ movie, index = 0 }: MovieCardProps) => {
  const navigate = useNavigate();
  const setSelectedMovieStore = useMovieStore(
    (state) => state.setSelectedMovie,
  );
  const { data: favorites = [] } = useQuery({
    queryKey: ["my-favorites"],
    queryFn: getMyFavorites,
  });
  const isFavorite = favorites.some((f) => f.movieId === movie.id);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const year = movie.releaseDate
    ? String(new Date(movie.releaseDate).getFullYear())
    : "—";

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
        className="group relative flex-shrink-0 w-[180px] cursor-pointer md:w-[200px]"
        onClick={() => setSelectedMovie(movie)}
      >
        <motion.div
          whileHover={{ scale: 1.05, y: -6 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl border border-white/8 shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:border-[#800517]/50 group-hover:shadow-[0_8px_40px_rgba(128,5,23,0.25)]"
        >
          <div className="relative aspect-[2/3] bg-[#111827]">
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />

            <div               className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

            <div className="absolute bottom-16 left-3 flex items-center gap-1">
              <Star size={11} className="fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-white">
                {movie.ratingAvg}
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-t from-[#800517]/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="absolute bottom-3 left-0 right-0 translate-y-2 px-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedMovie(movie);
                  setSelectedMovieStore(movie);
                  navigate("/book-tickets", { state: { movie } });
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#800517] py-2 text-xs font-semibold text-white shadow-lg transition-colors duration-200 hover:bg-[#a3162e]"
              >
                <Ticket size={12} />
                Book Ticket
              </motion.button>
            </div>
          </div>

          <div className="flex items-center justify-between bg-[#111827] px-3 py-2.5">
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-semibold leading-tight text-white">
                {movie.title}
              </h3>
              <div className="flex items-center gap-2 text-[11px] text-zinc-500">
                <Clock size={10} />
                <span>{movie.duration}</span>
                <span>·</span>
                <span>{year}</span>
              </div>
            </div>
            <FavoriteButton movieId={movie.id} isFavorite={isFavorite} movie={{ id: movie.id, title: movie.title, posterUrl: movie.posterUrl }} />
          </div>
        </motion.div>
      </motion.div>

      <MovieDetailsModal
        movie={selectedMovie}
        year={year}
        trailerUrl={movie.trailerUrl}
        onClose={() => setSelectedMovie(null)}
      />
    </>
  );
};
