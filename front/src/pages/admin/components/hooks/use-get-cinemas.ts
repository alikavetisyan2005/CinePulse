import { useQuery } from "@tanstack/react-query";
import { api } from "../../../../lib/api"
import type { Cinema } from "../types";

const getCinemas = async() => {
    const {data} = await api.get("/cinemas");
    return data
}

export const useGetCinemasHook = () => {
    return useQuery<Cinema[]>({
        queryKey: ['cinemas'],
        queryFn: getCinemas,
        refetchOnWindowFocus: true
    })
}