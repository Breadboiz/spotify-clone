import { AxiosInstance } from '@/lib/AxiosInstance'
import { useAuthStore } from '@/store/useAuthStore';
import { useAuth } from '@clerk/clerk-react'
import { Loader } from 'lucide-react'
import React, {  useEffect, useState } from 'react'

const updateApiToken = (token: string | null) => {
	if (token) AxiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
	else delete AxiosInstance.defaults.headers.common["Authorization"];
};

const AuthProvider = ({children} : { children : React.ReactNode}) => {
    const { getToken, userId } = useAuth();
	const [loading, setLoading] = useState(true);
    const {checkAdminStatus} = useAuthStore()
    
    useEffect(() => {   
        const initAuth = async () => {
           try {
                const token = await getToken();
                updateApiToken(token);
                await checkAdminStatus()

           }
           catch(err) {
                console.log(err);
           }
           finally {
                setLoading(false);
           }
            
        }
        initAuth();
    }, [getToken])
    if(loading) return <div className='h-screen w-full flex justify-center items-center '>
        <Loader  className='size-8 text-emerald-500 animate-spin'/>
        </div>
    return <>{children}</>;
}

export default AuthProvider