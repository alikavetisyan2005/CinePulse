import { useQuery } from "@tanstack/react-query";
import { Heart } from "lucide-react";
import { Navbar } from "../home/components/Navbar";
import { getMyFavorites } from "./hooks/use-get-my-favorites-hook";
import { FavoriteButton } from "./components/heart";
import { Footer } from "../home/components/Footer";


export const MyFavorites = () => {
  const { data: favorites = [], isLoading, isError } = useQuery({
    queryKey: ["my-favorites"],
    queryFn: getMyFavorites,
  });

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      <Navbar />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(128,5,23,0.25),_transparent_45%)]" />
        <div className="relative mx-auto max-w-6xl space-y-5 px-6 py-16 lg:px-10 lg:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#800517]/30 bg-[#800517]/10 px-4 py-1.5 text-sm font-medium text-[#ffdde0]">
            <Heart size={14} />
            Saved for later
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">My Favorites</h1>
            <p className="max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">Movies you've marked as favorites.</p>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-6 pb-16 lg:px-10">

        {isLoading ? <p className="text-zinc-400">Loading your favorites…</p> : null}
        {isError ? (
          <p className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4 text-rose-300">
            Could not load your favorites. Please sign in again and retry.
          </p>
        ) : null}
        {!isLoading && !isError && favorites.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-16 text-center">
            <Heart className="mx-auto text-zinc-500" size={36} />
            <h2 className="mt-4 text-xl font-semibold">No favorites yet</h2>
            <p className="mt-2 text-sm text-zinc-400">Tap the heart on any movie to save it here.</p>
          </div>
        ) : null}

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {favorites.map((entry) => (
            <article key={entry.movie.id} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111827]">
              <img src={entry.movie.posterUrl} alt={entry.movie.title} className="aspect-[2/3] w-full object-cover" />
              <div className="absolute right-2 top-2">
                <FavoriteButton movieId={entry.movie.id} isFavorite />
              </div>
              <div className="p-3">
                <h3 className="truncate text-sm font-semibold">{entry.movie.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer/>
    </div>
  );
};