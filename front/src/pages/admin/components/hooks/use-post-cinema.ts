import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../../lib/api"
import type { CinemaFormValues } from "../addCinema/AddCinema"
import { toast } from "react-toastify";
import type { AxiosError } from "axios";

const addCinema = async (data: CinemaFormValues) => {
    const response = await api.post("/cinemas", data);
    return response
}

export const usePostCinemaHook = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ['cinemas'],
        mutationFn: addCinema,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['cinemas']})
            toast.success("Cinema Successfully added")
        },
        onError: (error: AxiosError<{ message?: string }>) => {
            toast.error(error.response?.data.message || "Something went wrong please try again later");
        }
    })
}
