import { useMutation, useQueryClient } from "@tanstack/react-query"
import { api } from "../../../../lib/api"
import { toast } from "react-toastify"
import type { AxiosError } from "axios"

const deleteCinema = async(id: number) => {
    const res = await api.delete(`cinemas/${id}`)
    return res
}

export const useDeleteCinemaHook = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ['cinemas'],
        mutationFn: deleteCinema,
        onSuccess: () => {
            toast.success("Cinema Successfully deleted");
            queryClient.invalidateQueries({queryKey: ['cinemas']})
        },
        onError: (error: AxiosError<{ message?: string }>) => {
            toast.error(error.response?.data.message || "Something went wrong please try again later")
        }
    })
}
