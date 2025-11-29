import { create } from "zustand";
import api from "../api/axiosConfig";

export const useAuthStore = create((set) => ({
    user: null,
    token: localStorage.getItem("token") || null,

    login: async (email, password) => {
        const res = await api.post("/auth/login", { email, password });

        const { token, user } = res.data;
        localStorage.setItem("token", token);

        set({ user, token });

        return user.role;
    },

    logout: () => {
        localStorage.removeItem("token");
        set({ user: null, token: null });
    },
}));
