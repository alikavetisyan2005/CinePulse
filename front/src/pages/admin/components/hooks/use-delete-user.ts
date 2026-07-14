import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../../lib/api"
import { toast } from "react-toastify";
import type { AxiosError } from "axios";

const deleteUser = async (id: number) => {
    const res = await api.delete(`/users/${id}`);
    return res;
}

export const useDeleteUserHook = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteUser,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['users']})
            toast.success("User Successfully deleted");
        },
        onError: (error: AxiosError<{ message?: string }>) => {
            toast.error(error.response?.data.message || "Something went wrong please try again later");
        }
    })

}
