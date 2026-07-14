import { motion } from "framer-motion";
import { Building2, MapPin, Phone, Trash2, Film, Plus } from "lucide-react";
import { useGetCinemasHook } from "../hooks/use-get-cinemas";
import { Link } from "react-router-dom";
import { useDeleteCinemaHook } from "../hooks/use-delete-ciname";
import { Skeleton } from "../Skeleton";

export const Cinemas = () => {
  const { data: cinemas, isLoading } = useGetCinemasHook();
  const { mutate: deleteCinema } = useDeleteCinemaHook();

  return (
    <div className="min-h-full py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="max-w-6xl mx-auto space-y-6"
      >
        <motion.button
          className="dashboard-cta justify-end"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Plus size={16} />
          <Link to={"add"}>Add Cinema</Link>
        </motion.button>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-300 border border-white/10">
              <Building2 size={16} />
              Cinemas
            </span>
            <h1 className="mt-4 text-3xl font-extrabold text-white tracking-tight">
              All cinemas
            </h1>
            <p className="max-w-2xl text-sm text-zinc-400 mt-2">
              Manage and review all cinema locations with their details.
            </p>
          </div>
        </div>

        {isLoading ? (
          <Skeleton type="cinema" count={4} />
        ) : cinemas?.length ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {cinemas.map((cinema) => (
              <motion.div
                key={cinema.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="glass-card p-5 border border-white/10 rounded-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.18)] hover:border-white/20 transition-all duration-200"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#800517]/20 to-[#1a1a2e]/20 flex-shrink-0">
                      <img
                        src={cinema.logoUrl}
                        alt={`${cinema.name} logo`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          const parent = e.currentTarget.parentElement;
                          if (parent) {
                            const icon = document.createElement("div");
                            icon.className =
                              "flex items-center justify-center w-full h-full";
                            icon.innerHTML =
                              '<svg class="w-8 h-8" style="color: #800517;" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>';
                            parent.appendChild(icon);
                          }
                        }}
                      />
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#800517]/10 text-[#ffdde0] border border-[#800517]/15 text-xs font-semibold">
                      #{cinema.id}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-lg font-semibold text-white tracking-tight">
                      {cinema.name}
                    </h2>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-zinc-300">
                      <Film size={14} className="text-[#a8a8b3]" />
                      <span>Cinema</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <div className="flex items-start gap-2 text-sm text-zinc-400">
                      <MapPin
                        size={14}
                        className="text-[#a8a8b3] flex-shrink-0 mt-0.5"
                      />
                      <span className="break-words">{cinema.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <Phone
                        size={14}
                        className="text-[#a8a8b3] flex-shrink-0"
                      />
                      <span>{cinema.phone}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteCinema(cinema.id)}
                    type="button"
                    className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-[#800517]/25 bg-[#800517]/10 px-4 py-2 text-sm font-semibold text-[#ffdde0] transition-all duration-200 hover:bg-[#800517]/20 hover:border-[#800517]/40"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="glass-card p-8 rounded-[24px] border border-white/10 text-center text-zinc-400">
            No cinemas available yet.
          </div>
        )}
      </motion.div>
    </div>
  );
};
