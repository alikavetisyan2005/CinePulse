import { Heart } from "lucide-react";
import { useFavoriteToggle } from "../hooks/use-get-my-favorites-hook";

type FavoriteButtonProps = {
  movieId: number;
  isFavorite: boolean;
  movie?: { id: number; title: string; posterUrl: string };
};

export const FavoriteButton = ({ movieId, isFavorite, movie }: FavoriteButtonProps) => {
  const { mutate, isPending } = useFavoriteToggle();

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        mutate({ movieId, isFavorite, movie });
      }}
      disabled={isPending}
      className="rounded-full bg-black/40 p-2 backdrop-blur transition hover:bg-black/60 disabled:opacity-50"
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart size={18} className={isFavorite ? "fill-[#800517] text-[#800517]" : "text-white"} />
    </button>
  );
};