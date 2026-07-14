import {
  Clock3,
  MapPin,
  Phone,
  Sparkles,
  Ticket,
} from "lucide-react";
import { Navbar } from "../home/components/Navbar";
import { useGetCinemasHook } from "../admin/components/hooks/use-get-cinemas";
import { motion } from "framer-motion";
import { useGetScreeningsHook } from "../admin/components/screenings/hooks/use-get-screenings-hook";
import { Footer } from "../home/components/Footer";

export const CinemasList = () => {
  const { data: cinemas = [], isLoading } = useGetCinemasHook();
  const {data: screenings = []} = useGetScreeningsHook();

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      <Navbar />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(128,5,23,0.25),_transparent_45%)]" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-24">
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#800517]/30 bg-[#800517]/10 px-4 py-1.5 text-sm font-medium text-[#ffdde0]">
              <Sparkles size={14} />
              Active Cinemas
            </div>
            <div className="space-y-3">
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                Find the perfect place for your next movie night
              </h1>
              <p className="max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
                Discover vibrant cinema spots with premium screening rooms,
                convenient locations, and always-on showtime energy.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#800517]">
              <Ticket size={16} />
              Now Showing
            </div>
            <p className="mt-3 text-3xl font-semibold text-white">
              {screenings.length}
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              From blockbuster premieres to cozy late-night screenings.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-2">
          {!isLoading &&
            cinemas.map((cinema) => (
              <article
                key={cinema.name}
                className="group rounded-[28px] border border-white/10 bg-[#111111] p-6 shadow-[0_10px_40px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#800517]/40 hover:shadow-[0_18px_60px_rgba(128,5,23,0.2)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#800517]/15 text-[#800517]">
                    <img
                      src={cinema.logoUrl}
                      alt="cinema logo"
                      className="rounded"
                    />
                  </div>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                    Open now
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  <h2 className="text-2xl font-semibold text-white">
                    {cinema.name}
                  </h2>
                  {/* <p className="text-sm text-zinc-400">{cinema.vibe}</p> */}
                </div>

                <div className="mt-6 space-y-3 text-sm text-zinc-300">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-zinc-500" />
                    <span>{cinema.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={16} className="text-zinc-500" />
                    <span>{cinema.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock3 size={16} className="text-zinc-500" />
                    <span>24/7</span>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <motion.a
                    href={`tel:${cinema.phone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#800517]/30 bg-[#800517]/10 px-4 py-2 text-sm font-semibold text-[#ffdde0] transition-colors duration-200 hover:bg-[#800517]/20"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Phone size={16} />
                    Call Now
                  </motion.a>
                </div>
              </article>
            ))}
        </div>
      </section>
      <Footer/>
    </div>
  );
};
