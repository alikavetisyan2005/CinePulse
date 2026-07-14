import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const TrendingBanner = () => {
  const navigate = useNavigate();
  return (
    <section className="py-8">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[32px] overflow-hidden"
        >

          <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#800517]/15 to-[#09090B]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(128,5,23,0.2)_0%,transparent_70%)]" />
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-20%] left-[10%] w-[400px] h-[400px] rounded-full bg-[#800517]/12 blur-[80px] pointer-events-none"
          />
          <motion.div
            animate={{ x: [0, -40, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-[-20%] right-[10%] w-[350px] h-[350px] rounded-full bg-[#800517]/10 blur-[70px] pointer-events-none"
          />

          
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#800517]/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#800517]/40 to-transparent" />

         
          <div className="relative px-8 py-12 md:px-14 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left space-y-4 max-w-[560px]">
              
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="inline-flex items-center gap-2 bg-[#800517]/15 border border-[#800517]/30 rounded-full px-4 py-1.5"
              >
                <Sparkles size={13} className="text-[#800517]" />
                <span className="text-xs font-bold tracking-widest text-[#ffdde0] uppercase">
                  New Releases
                </span>
              </motion.div>

              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
                Discover the{" "}
                <span className="bg-gradient-to-r from-[#800517] to-[#e8506a] bg-clip-text text-transparent">
                  hottest films
                </span>{" "}
                of the season
              </h2>

              <p className="text-sm leading-7 text-zinc-400 max-w-[420px]">
                From blockbuster premieres to indie gems — find your next favourite film and book
                your seat before it sells out. New screenings added every week.
              </p>

              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <motion.button
                  onClick={() => navigate("/movies")}
                  whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(128,5,23,0.45)" }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 bg-[#800517] hover:bg-[#a3162e] text-white font-semibold px-6 py-3 rounded-2xl shadow-[0_8px_25px_rgba(128,5,23,0.3)] transition-colors duration-200"
                >
                  Explore Now
                  <ArrowRight size={16} />
                </motion.button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 md:gap-6 flex-shrink-0">
              {[
                { value: "200+", label: "Movies" },
                { value: "15+", label: "Cinemas" },
                { value: "50K+", label: "Bookings" },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="text-center px-5 py-4 rounded-2xl bg-white/4 border border-white/8 backdrop-blur-sm"
                >
                  <p className="text-2xl md:text-3xl font-black text-white">{value}</p>
                  <p className="text-xs text-zinc-500 mt-1 font-medium uppercase tracking-wider">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
