import { useState } from "react";
import type { Movie } from "../../admin/components/types";
import { MoviePosterCard } from "./MoviePosterCard";
import { MovieDetailsModal } from "./MovieDetailsModal";

export const MovieGridCard = ({
  movie,
  index,
}: {
  movie: Movie;
  index: number;
}) => {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const year = movie.releaseDate
    ? String(new Date(movie.releaseDate).getFullYear())
    : "—";

  return (
    <>
      <MoviePosterCard movie={movie} index={index} onOpen={setSelectedMovie} />
      <MovieDetailsModal
        movie={selectedMovie}
        year={year}
        trailerUrl={movie.trailerUrl}
        onClose={() => setSelectedMovie(null)}
      />
    </>
  );
};
