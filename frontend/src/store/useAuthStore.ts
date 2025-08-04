import { AxiosInstance } from "@/lib/AxiosInstance";
import { create } from "zustand";


interface AuthStore {
    isAdmin: boolean;
	isLoading: boolean;
	error: string | null;

	checkAdminStatus: () => Promise<void>;
	reset: () => void;
}

export const useAuthStore = create<AuthStore>((set)=> ({
    isAdmin: false,
    isLoading: false,
    error: null,
    checkAdminStatus: async () => {
        set({isLoading:true})
        try {
            const response = await AxiosInstance.get("/api/admin")
            set({isAdmin: response.data.admin})
        } catch (error: any) {
            set({error: error})
        }finally{
            set({isLoading: false})
        }
    },
    reset() {
        set({isAdmin: false, isLoading: false, error: null})
    },
}))