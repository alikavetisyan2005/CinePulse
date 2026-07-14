import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../lib/api"
import type { Movie } from "../types";

const getMovies = async (): Promise<Movie[]> => {
    const {data} = await api.get("/movies");
    return data;
}

export const useGetMovies = () => {
    return useQuery<Movie[]>({
        queryKey: ['movies'],
        queryFn: getMovies,
        refetchOnWindowFocus: false
    })
}

