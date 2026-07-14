import { useMutation } from "@tanstack/react-query";
import { api } from "../../../../lib/api"
import { toast } from "react-toastify";
import type { MovieFormValues } from "../addMovie/AddMovie";
import type { AxiosError } from "axios";


const postMovie = async(data: MovieFormValues) => {
    const response = await api.post("/movies", data);
    return response.data
}

export const usePostMovie = () => {
    return useMutation({
        mutationKey: ['movies'],
        mutationFn: postMovie,
        onSuccess: () => {
            toast.success("Movie successfully added")
        },
        onError: (error: AxiosError<{ message?: string }>) => {
            toast.error(error.response?.data.message || "Something went wrong please try again later")
        }
    })
}
