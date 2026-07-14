import { HomeMovieCard } from "./HomeMovieCard";

type MovieCardProps = {
  movie: import("../../admin/components/types").Movie;
  index?: number;
};

export const MovieCard = ({ movie, index = 0 }: MovieCardProps) => {
  return <HomeMovieCard movie={movie} index={index} />;
};
