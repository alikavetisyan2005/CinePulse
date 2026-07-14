import { useMutation } from "@tanstack/react-query";
import type { registerdata } from "../types/register";
import { toast } from "react-toastify";
import { api } from "../../../lib/api";
import type { AxiosError } from "axios";

const registerUser = async(formData: registerdata) => {
    const response = await api.post('/auth/register', formData);
    return response.data;
}
export function useRegiter(){
    return useMutation({
        mutationFn: registerUser,
        mutationKey: ['register'],
        onSuccess: () => {
            toast.success("You have been registered successfully...")
        },
        onError(err: AxiosError<{ message?: string }>){
            console.error(err)
            toast.error(err.response?.data?.message || "SomeThing went wrong please try again later")
        }
    }) 
}
