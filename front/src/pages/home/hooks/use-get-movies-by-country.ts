import { useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/api";

const getMoviesByCountry = async (country: string) => {
  const response = await api.get("/movies", {
    params: { country },
  });
  return response.data;
};

export function useGetMoviesByCountryHook(country: string) {
  return useQuery({
    queryKey: ["movies", "country", country],
    queryFn: () => getMoviesByCountry(country),
    enabled: !!country,
  });
}