import { motion, AnimatePresence } from "framer-motion";
import { Star, Info } from "lucide-react";

type FloatingPosterProps = {
  movie: {
    id: number;
    poster: string;
    title: string;
    rating: number;
    duration: string;
    year: number;
    accentColor: string;
  };
};

export const FloatingPoster = ({ movie }: FloatingPosterProps) => {
  return (
    <div className="hidden xl:block flex-shrink-0 relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={movie.id + "-poster"}
          initial={{ opacity: 0, y: 30, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.96 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div
              className="absolute inset-0 rounded-[28px] blur-3xl opacity-40 scale-90 translate-y-6"
              style={{ background: movie.accentColor }}
            />

            <div className="relative w-[280px] rounded-[28px] overflow-hidden border border-white/12 shadow-[0_40px_80px_rgba(0,0,0,0.7)]">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full aspect-[2/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-2 mb-1">
                  <Star size={12} className="fill-amber-400 text-amber-400" />
                  <span className="text-white text-xs font-bold">{movie.rating}</span>
                </div>
                <p className="text-white font-bold text-sm">{movie.title}</p>
                <p className="text-zinc-400 text-xs mt-0.5">{movie.duration} · {movie.year}</p>
              </div>

              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 flex items-center justify-center">
                <Info size={14} className="text-white" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
