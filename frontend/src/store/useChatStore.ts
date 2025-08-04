import { AxiosInstance } from "@/lib/AxiosInstance"
import { create } from "zustand"

interface ChatStore {
    users: any[],
    isLoading: boolean,
    error: string | null,
    fetchUser: () => Promise<void>,
}

export const useChatStore = create<ChatStore>((set)=>(
    {
    users: [],
    isLoading: false,
    error: null,
    fetchUser :async ()=>{
        set({isLoading:true})
        try{
            const response = await AxiosInstance.get('/api/users')
            set({
                users: response.data.metadata
            })
        }
        catch(err:any){
            console.error(err)
            set({error: err.message})
        }
        finally{
            set({isLoading:false})
        }
    }
}))