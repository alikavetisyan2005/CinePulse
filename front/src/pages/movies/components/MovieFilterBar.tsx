import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Film,
  X,
  Star,
  Ticket,
  ChevronDown,
  Grid3X3,
  LayoutList,
} from "lucide-react";

const GENRES = ["All", "Action", "Drama", "Comedy", "Thriller", "Sci-Fi", "Biography", "Horror", "Romance"];
const SORT_OPTIONS = [
  { label: "Rating (High to Low)", value: "rating-desc" },
  { label: "Rating (Low to High)", value: "rating-asc" },
  { label: "Newest First", value: "date-desc" },
  { label: "Oldest First", value: "date-asc" },
  { label: "A – Z", value: "alpha-asc" },
];

interface MovieFilterBarProps {
  search: string;
  setSearch: (v: string) => void;
  sortBy: string;
  setSortBy: (v: string) => void;
  viewMode: "grid" | "list";
  setViewMode: (v: "grid" | "list") => void;
  filterOpen: boolean;
  setFilterOpen: (v: boolean) => void;
  selectedGenre: string;
  setSelectedGenre: (v: string) => void;
  activeTab: "all" | "nowplaying" | "upcoming";
  setActiveTab: (v: "all" | "nowplaying" | "upcoming") => void;
}

export const MovieFilterBar = ({
  search,
  setSearch,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  filterOpen,
  setFilterOpen,
  selectedGenre,
  setSelectedGenre,
  activeTab,
  setActiveTab,
}: MovieFilterBarProps) => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="flex items-center gap-1 mb-8 bg-white/4 border border-white/8 rounded-2xl p-1 w-fit"
      >
        {(
          [
            { key: "all", label: "All Movies", icon: Film },
            { key: "nowplaying", label: "Now Playing", icon: Ticket },
            { key: "upcoming", label: "Coming Soon", icon: Star },
          ] as const
        ).map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeTab === key
                ? "bg-[#800517] text-white shadow-[0_4px_16px_rgba(128,5,23,0.4)]"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8"
      >
        <div className="relative flex-1 max-w-[480px]">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search movies by title..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-10 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#800517]/50 focus:ring-1 focus:ring-[#800517]/20 transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="appearance-none bg-white/5 border border-white/10 rounded-2xl pl-4 pr-9 py-3 text-sm text-zinc-300 focus:outline-none focus:border-[#800517]/50 transition-all cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value} className="bg-[#111827]">
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"
          />
        </div>

        <button
          onClick={() => setFilterOpen(!filterOpen)}
          className={`flex items-center gap-2 px-4 py-3 rounded-2xl border text-sm font-medium transition-all duration-200 ${
            filterOpen
              ? "bg-[#800517]/15 border-[#800517]/40 text-[#ffdde0]"
              : "bg-white/5 border-white/10 text-zinc-400 hover:text-white hover:bg-white/8"
          }`}
        >
          <SlidersHorizontal size={15} />
          Filters
        </button>

        <div className="flex items-center gap-1 bg-white/4 border border-white/8 rounded-2xl p-1 ml-auto sm:ml-0">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2.5 rounded-xl transition-all duration-200 ${
              viewMode === "grid"
                ? "bg-[#800517] text-white shadow-[0_2px_10px_rgba(128,5,23,0.3)]"
                : "text-zinc-500 hover:text-white"
            }`}
          >
            <Grid3X3 size={15} />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2.5 rounded-xl transition-all duration-200 ${
              viewMode === "list"
                ? "bg-[#800517] text-white shadow-[0_2px_10px_rgba(128,5,23,0.3)]"
                : "text-zinc-500 hover:text-white"
            }`}
          >
            <LayoutList size={15} />
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {filterOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden mb-8"
          >
            <div className="flex flex-wrap gap-2 pt-1 pb-4">
              {GENRES.map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGenre(g)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                    selectedGenre === g
                      ? "bg-[#800517] border-[#800517] text-white shadow-[0_2px_12px_rgba(128,5,23,0.35)]"
                      : "bg-white/4 border-white/8 text-zinc-400 hover:text-white hover:border-white/20"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
