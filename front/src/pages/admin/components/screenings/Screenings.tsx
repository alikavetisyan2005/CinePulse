import { motion } from "framer-motion";
import {
  CalendarDays,
  Plus,
  Sparkles,
} from "lucide-react";
import { useGetScreeningsHook } from "./hooks/use-get-screenings-hook";
import type { Screening } from "../types";
import { Link } from "react-router-dom";

export const Screenings = () => {
  const { data: screenings = [], isLoading } = useGetScreeningsHook();
  return (
    <div className="min-h-full py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="max-w-6xl mx-auto space-y-6"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-300 border border-white/10">
              <CalendarDays size={16} />
              Screenings
            </span>
            <h1 className="mt-4 text-3xl font-extrabold text-white tracking-tight">
              Upcoming screenings
            </h1>
            <p className="max-w-2xl text-sm text-zinc-400 mt-2">
              Keep your schedule organized with a clear view of the next
              sessions and a quick way to add new ones.
            </p>
          </div>

          <Link
            to={"add"}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#800517] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(128,5,23,0.25)] transition-all duration-200 hover:bg-[#a3162e]"
          >
            <Plus size={16} />
            Add Screening
          </Link>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="glass-card rounded-[24px] border border-white/10 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Next sessions
                </h2>
                <p className="text-sm text-zinc-400">
                  A quick preview of your upcoming cinema shows.
                </p>
              </div>
              <span className="rounded-full border border-[#800517]/20 bg-[#800517]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#ffdde0]">
                Live
              </span>
            </div>

            {!isLoading ? (
              <div className="mt-5 space-y-3">
                {screenings.map((screening: Screening) => (
                  <div
                    key={screening.id}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex gap-4">
                      <img
                        src={screening.movie.posterUrl}
                        alt={screening.movie.title}
                        className="w-20 h-28 rounded-lg object-cover"
                      />

                      <div>
                        <h3 className="text-white font-semibold text-lg">
                          {screening.movie.title}
                        </h3>

                        <div className="mt-3 flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/10">
                            <img
                              src={screening.hall.cinema.logoUrl}
                              alt={screening.hall.cinema.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-white">
                              {screening.hall.cinema.name}
                            </div>
                            <div className="text-xs text-zinc-500">
                              {screening.hall.name}
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 text-sm text-zinc-300">
                          {new Date(screening.startTime).toLocaleDateString()}{" "}
                          {new Date(screening.startTime).toLocaleTimeString(
                            [],
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            },
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>Loading...</p>
            )}
          </div>

          <div className="glass-card rounded-[24px] border border-white/10 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
            <div className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
              <Sparkles size={16} className="text-[#ffdde0]" />
              Overview
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[20px] border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-zinc-400">Total this week</p>
                <p className="mt-2 text-2xl font-semibold text-white">18</p>
              </div>
              <div className="rounded-[20px] border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-zinc-400">Peak slot</p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  8:15 PM
                </p>
              </div>
              <div className="rounded-[20px] border border-white/10 bg-white/5 p-4 sm:col-span-2">
                <p className="text-sm text-zinc-400">Most popular cinema</p>
                <p className="mt-2 text-xl font-semibold text-white">
                  CineHub Downtown
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
