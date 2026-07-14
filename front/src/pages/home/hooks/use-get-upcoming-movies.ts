import { useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/api";

const getComingSoonMovies = async () => {
  const response = await api.get("/movies/coming-soon");
  return response.data;
};

export const useGetComingSoonMoviesHook = () =>  {
  return useQuery({
    queryKey: ["movies", "coming-soon"],
    queryFn: getComingSoonMovies,
  });
}