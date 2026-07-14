import { useQuery } from "@tanstack/react-query";
import type { User } from "../types";
import { api } from "../../../../lib/api";

const getUsers = async():Promise<User[]> => {
    const {data} = await api.get('/users');
    return data;
}

export const useGetUsers = () => {
    return useQuery({
        queryKey: ['users'],
        queryFn: getUsers,
        refetchOnWindowFocus: true
    })
}