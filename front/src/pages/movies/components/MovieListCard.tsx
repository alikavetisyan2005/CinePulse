import type { Movie } from "../../admin/components/types";
import { motion } from "framer-motion";
import { Clock, Star, Ticket } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useMovieStore } from "../../../store/store";
import { FavoriteButton } from "../../favorites/components/heart";
import { getMyFavorites } from "../../favorites/hooks/use-get-my-favorites-hook";
import { useQuery } from "@tanstack/react-query";

export const MovieListCard = ({
  movie,
  index,
}: {
  movie: Movie;
  index: number;
}) => {
  const { data: favorites = [] } = useQuery({
    queryKey: ["my-favorites"],
    queryFn: getMyFavorites,
  });
  const isFavorite = favorites.some((f) => f.movieId === movie.id);
  const year = movie.releaseDate
    ? new Date(movie.releaseDate).getFullYear()
    : "—";
  const navigate = useNavigate();
  const setSelectedMovie = useMovieStore((state) => state.setSelectedMovie);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
      className="group flex gap-4 bg-[#111827]/60 border border-white/6 hover:border-[#800517]/30 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgba(128,5,23,0.15)] cursor-pointer"
    >
      <div className="relative flex-shrink-0 w-[90px] aspect-[2/3]">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://via.placeholder.com/90x135/111827/444?text=No+Image";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#111827]/30" />
      </div>

      <div className="flex-1 flex flex-col justify-center py-4 pr-4 gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-white font-semibold text-base leading-tight line-clamp-1">
            {movie.title}
          </h3>
          <div className="flex-shrink-0">
            <FavoriteButton movieId={movie.id} isFavorite={isFavorite} movie={{ id: movie.id, title: movie.title, posterUrl: movie.posterUrl }} />
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-zinc-400 flex-wrap">
          <div className="flex items-center gap-1">
            <Star size={11} className="fill-amber-400 text-amber-400" />
            <span className="font-bold text-white">
              {movie.ratingAvg ?? "—"}
            </span>
          </div>
          <span className="text-zinc-600">·</span>
          <div className="flex items-center gap-1">
            <Clock size={10} className="text-zinc-500" />
            <span>{movie.duration ? `${movie.duration}m` : "—"}</span>
          </div>
          <span className="text-zinc-600">·</span>
          <span>{year}</span>
          {movie.language && (
            <>
              <span className="text-zinc-600">·</span>
              <span className="uppercase">{movie.language}</span>
            </>
          )}
        </div>

        <p className="text-zinc-500 text-xs leading-relaxed line-clamp-2 max-w-[600px]">
          {movie.description || "No description available."}
        </p>

        <div className="flex items-center gap-2 pt-1">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              setSelectedMovie(movie);
              navigate("/book-tickets", { state: { movie } });
            }}
            className="flex items-center gap-1.5 bg-[#800517] hover:bg-[#a3162e] text-white text-xs font-semibold px-4 py-1.5 rounded-xl shadow-md transition-colors duration-200"
          >
            <Ticket size={11} />
            Book Ticket
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
