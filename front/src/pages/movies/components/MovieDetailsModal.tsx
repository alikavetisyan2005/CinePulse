import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Play, Ticket, X } from "lucide-react";
import type { Movie } from "../../admin/components/types";

type MovieDetailsModalProps = {
  movie: Movie | null;
  year: string;
  trailerUrl: string | null;
  onClose: () => void;
};

const getTrailerEmbedUrl = (url: string) => {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    if (
      parsed.hostname.includes("youtube.com") ||
      parsed.hostname.includes("youtu.be")
    ) {
      const videoId =
        parsed.searchParams.get("v") ||
        parsed.pathname.split("/").filter(Boolean).pop();
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }
  } catch {
    return url;
  }

  return url;
};

export const MovieDetailsModal = ({
  movie,
  year,
  trailerUrl,
  onClose,
}: MovieDetailsModalProps) => {
  const navigate = useNavigate();
  const embedUrl = trailerUrl ? getTrailerEmbedUrl(trailerUrl) : null;

  return (
    <AnimatePresence>
      {movie && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/10 bg-[#09090B] shadow-[0_20px_80px_rgba(0,0,0,0.7)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/50 text-zinc-200 transition hover:bg-white/10"
              aria-label="Close movie details"
            >
              <X size={18} />
            </button>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative min-h-[320px] lg:min-h-[460px]">
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://via.placeholder.com/500x700/111827/444?text=No+Image";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-sm text-zinc-200 backdrop-blur-sm">
                  {movie.country || "Worldwide"}
                </div>
              </div>

              <div className="flex flex-col gap-5 p-6 sm:p-8 lg:p-10">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#800517]/30 bg-[#800517]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#ffdde0]">
                    <Play size={12} />
                    Now Showing
                  </div>
                  <div>
                    <h2 className="text-3xl font-semibold text-white">
                      {movie.title}
                    </h2>
                    <p className="mt-2 text-sm text-zinc-400">
                      {year} • {movie.duration ? `${movie.duration} min` : "—"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
                    {movie.language || "English"}
                  </span>
                  <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-xs text-amber-300">
                    ★ {movie.ratingAvg ?? "—"}
                  </span>
                </div>

                <p className="text-sm leading-7 text-zinc-400">
                  {movie.description || "No description available yet."}
                </p>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4">
                  {embedUrl ? (
                    <div className="overflow-hidden rounded-xl">
                      <iframe
                        className="h-56 w-full rounded-xl sm:h-64"
                        src={embedUrl}
                        title={`${movie.title} trailer`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="flex h-56 items-center justify-center rounded-xl border border-dashed border-white/10 bg-black/20 text-sm text-zinc-400">
                      Trailer unavailable for this movie.
                    </div>
                  )}
                </div>

                <div className="mt-auto flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (movie) {
                        onClose();
                        navigate("/book-tickets", { state: { movie } });
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#800517] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#a3162e]"
                  >
                    <Ticket size={14} />
                    Book Ticket
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-white/10"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
