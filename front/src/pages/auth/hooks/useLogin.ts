import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { api } from "../../../lib/api";
import { useAuthStore } from "../../../store/store";
import { useNavigate } from "react-router-dom";
import type { AxiosError } from "axios";

export type loginData = {
    email:string,
    password:string
}

const loginUser = async(formData: loginData) => {
    const response = await api.post("/auth/login", formData);
    return response.data
}
export function useLogin() {
    const setAuth = useAuthStore((state) => state.setAuth);
    const navigate = useNavigate();

    return useMutation({
        mutationFn: loginUser,
        mutationKey: ['login'],
        onSuccess: (data) => {
            console.log("LOGIN RESPONSE:", data);
            setAuth(data.user, data.token);
            toast.success("Logged in successfully");
            navigate("/admin");
        },
        onError: (err: AxiosError<{ message?: string }>) => {
            toast.error(err.response?.data?.message || "Something went wrong please try again later");
        }
    })
}
