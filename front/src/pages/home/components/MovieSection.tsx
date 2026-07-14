import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { MovieCard} from "./MovieCard";
import type { Movie } from "../../admin/components/types";

type MovieSectionProps = {
  title: string;
  subtitle?: string;
  movies: Movie[];
  accentLabel?: string;
};

export const MovieSection = ({ title, subtitle, movies, accentLabel }: MovieSectionProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? 440 : -440, behavior: "smooth" });
  };

  return (
    <section className="py-8">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-6"
        >
          <div className="space-y-1">
            {accentLabel && (
              <span className="text-xs font-bold tracking-widest text-[#800517] uppercase">
                {accentLabel}
              </span>
            )}
            <h2 className="text-2xl font-bold text-white">{title}</h2>
            {subtitle && <p className="text-sm text-zinc-500">{subtitle}</p>}
          </div>

          <div className="flex items-center gap-3">
            <button className="text-sm font-medium text-zinc-400 hover:text-[#800517] transition-colors duration-200 flex items-center gap-1">
              See All <ChevronRight size={14} />
            </button>
            <div className="flex items-center gap-1">
              <button
                onClick={() => scroll("left")}
                className="w-8 h-8 rounded-full bg-white/6 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/12 hover:border-white/20 transition-all duration-200"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => scroll("right")}
                className="w-8 h-8 rounded-full bg-white/6 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/12 hover:border-white/20 transition-all duration-200"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#09090B] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#09090B] to-transparent z-10 pointer-events-none" />

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <style>{`
              .hide-scrollbar::-webkit-scrollbar { display: none; }
            `}</style>
            {movies.map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
