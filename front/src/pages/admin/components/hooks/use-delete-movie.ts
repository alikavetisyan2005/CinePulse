import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../../lib/api"
import { toast } from "react-toastify";
import type { AxiosError } from "axios";

const deleteMovie = async(id: number) => {
    const res = await api.delete(`/movies/${id}`);
    return res.data;
}

export const useDeleteMovieHook = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: deleteMovie,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['movies']})
            toast.success("Movie Successfully deleted")
        },
        onError: (error: AxiosError<{ message?: string }>) => {
            toast.error(error.response?.data.message || "Something went wrong please try again later")
        }
    })
}
