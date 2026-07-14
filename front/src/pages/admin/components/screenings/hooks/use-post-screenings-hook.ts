import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../../../lib/api";
import type { ScreeningFormValues } from "../components/AddScreening";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";

const postScreening = async(data: ScreeningFormValues) => {
    const response = await api.post("/screenings", data);
    return response.data;
}

export const usePostScreeningHook = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ['screenings'],
        mutationFn: postScreening,
        onSuccess: () => {
            toast.success("Screening successfully added");
            queryClient.invalidateQueries({queryKey: ['screenings']})
        },
        onError: (error: AxiosError<{ message?: string }>) => {
            toast.error(error.response?.data.message || "Something went wrong please try again later");
        }
    })
}
