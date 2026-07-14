import { motion } from "framer-motion";
import { MapPin, Layers, ArrowRight, Star } from "lucide-react";
import { useGetCinemasHook } from "../../admin/components/hooks/use-get-cinemas";
import { useNavigate } from "react-router-dom";

export const CinemaSection = () => {
  const {data: cinemas = []} = useGetCinemasHook();
  const navigate = useNavigate();
  
  return (
    <section className="py-12">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-8"
        >
          <div className="space-y-1">
            <span className="text-xs font-bold tracking-widest text-[#800517] uppercase">
              Partner Venues
            </span>
            <h2 className="text-2xl font-bold text-white">Featured Cinemas</h2>
            <p className="text-sm text-zinc-500">Premium venues across Armenia</p>
          </div>
          <button onClick={() => navigate("cinemas")}className="text-sm font-medium text-zinc-400 hover:text-[#800517] transition-colors duration-200 flex items-center gap-1">
            View All Cinemas <ArrowRight size={14} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cinemas.map((cinema, i) => (
            <motion.div
              key={cinema.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative bg-[#111827]/80 backdrop-blur-sm border border-white/8 rounded-3xl overflow-hidden hover:border-white/16 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-400 cursor-pointer"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-3xl"
              />

              <div className="relative p-6 space-y-5">
                <div className="flex items-start justify-between">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 shadow-lg"
                  >
                    <img src={cinema.logoUrl} alt="cinema logo" className="rounded lg"/>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white">{cinema.name}</h3>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <MapPin size={13} className="text-zinc-500 flex-shrink-0" />
                    <span className="text-sm text-zinc-400">{cinema.address}</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-500 leading-relaxed">{cinema.phone}</p>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <Layers size={13} className="text-zinc-500" />
                    <span className="text-xs text-zinc-400">
                      <span className="text-white font-semibold"></span> Halls
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star size={13} className="fill-amber-400 text-amber-400" />
                    <span className="text-xs text-white font-semibold"></span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold text-sm transition-all duration-200 border"

                >
                  View Screenings
                  <ArrowRight size={15} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
