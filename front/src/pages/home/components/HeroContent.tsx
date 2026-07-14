import { motion, AnimatePresence } from "framer-motion";
import { Star, Clock, Calendar, Play, Ticket } from "lucide-react";

type HeroContentProps = {
  movie: {
    id: number;
    title: string;
    tagline: string;
    description: string;
    genres: string[];
    rating: number;
    duration: string;
    year: number;
  };
  direction: number;
  variants: {
    enter: (dir: number) => { opacity: number; x: number };
    center: { opacity: number; x: number };
    exit: (dir: number) => { opacity: number; x: number };
  };
};

export const HeroContent = ({ movie, direction, variants }: HeroContentProps) => {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={movie.id + "-text"}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="max-w-[560px] space-y-6"
      >
        <div className="inline-flex items-center gap-2 bg-[#800517]/15 border border-[#800517]/30 rounded-full px-4 py-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#800517] animate-pulse" />
          <span className="text-xs font-semibold tracking-widest text-[#ffdde0] uppercase">
            Featured Film
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {movie.genres.map((g) => (
            <span
              key={g}
              className="text-xs font-medium px-3 py-1 rounded-full bg-white/8 border border-white/12 text-zinc-300"
            >
              {g}
            </span>
          ))}
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight">
          {movie.title}
        </h1>

        <p className="text-base text-[#800517] font-medium italic">{movie.tagline}</p>

        <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-300">
          <div className="flex items-center gap-1.5">
            <Star size={15} className="fill-amber-400 text-amber-400" />
            <span className="font-bold text-white">{movie.rating}</span>
            <span className="text-zinc-500">/10 IMDb</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={15} className="text-zinc-500" />
            <span>{movie.duration}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar size={15} className="text-zinc-500" />
            <span>{movie.year}</span>
          </div>
        </div>

        <p className="text-sm leading-7 text-zinc-400 max-w-[480px]">
          {movie.description}
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(128,5,23,0.45)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 bg-[#800517] hover:bg-[#a3162e] text-white font-semibold px-7 py-3.5 rounded-2xl shadow-[0_8px_30px_rgba(128,5,23,0.3)] transition-colors duration-200"
          >
            <Ticket size={18} />
            Book Now
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.12)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 bg-white/8 hover:bg-white/12 backdrop-blur-md border border-white/15 text-white font-semibold px-7 py-3.5 rounded-2xl transition-all duration-200"
          >
            <Play size={18} className="fill-white" />
            Watch Trailer
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
