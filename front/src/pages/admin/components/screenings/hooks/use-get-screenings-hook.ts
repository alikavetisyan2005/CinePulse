import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../../lib/api"
import type { Screening } from "../../types";

const getScreenings = async() => {
    const response = await api.get("/screenings");
    return response.data
}

export const useGetScreeningsHook = () => {
    return useQuery<Screening[]>({
        queryKey: ['screenings'],
        queryFn: getScreenings,
        refetchOnWindowFocus: true,
        select: (screenings) =>
            screenings.filter((screening) => new Date(screening.endTime) > new Date()),
    })
}

