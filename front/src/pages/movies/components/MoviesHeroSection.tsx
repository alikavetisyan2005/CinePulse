import { motion } from "framer-motion";

interface MoviesHeroSectionProps {
  totalMovies: number | undefined;
  comingSoonCount: number | undefined;
}

export const MoviesHeroSection = ({ totalMovies, comingSoonCount }: MoviesHeroSectionProps) => {
  return (
    <section className="relative w-full min-h-[52vh] flex items-center overflow-hidden">
      {/* Background layers */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600&q=80)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/90 to-[#09090B]/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/50" />

      {/* Animated accent glow */}
      <motion.div
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to top, #80051722, transparent)" }}
      />

      {/* Floating film-reel dots */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -20, 0],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 3 + i * 0.7,
            repeat: Infinity,
            delay: i * 0.4,
          }}
          className="absolute rounded-full bg-[#800517]"
          style={{
            width: 4 + i * 2,
            height: 4 + i * 2,
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 20}%`,
            filter: "blur(1px)",
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1400px] w-full px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-[640px] space-y-5"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#800517]/15 border border-[#800517]/30 rounded-full px-4 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#800517] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-[#ffdde0] uppercase">
              Our Collection
            </span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.05] tracking-tight">
            Discover <span className="text-[#800517]">Movies</span>
          </h1>

          <p className="text-base leading-7 text-zinc-400 max-w-[480px]">
            Browse our entire catalog — from blockbusters to hidden gems. Find your next favourite
            film and book your seat in seconds.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-6 pt-2">
            {[
              { label: "Total Films", value: totalMovies ?? "—" },
              { label: "Coming Soon", value: comingSoonCount ?? "—" },
              { label: "Languages", value: "10+" },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col">
                <span className="text-2xl font-black text-white">{value}</span>
                <span className="text-xs text-zinc-500 font-medium">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
