import React, { useEffect, useRef } from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Loader } from 'lucide-react'
import { useUser } from '@clerk/clerk-react'
import { useNavigate } from 'react-router-dom'
import { AxiosInstance } from '@/lib/AxiosInstance'


const AuthenticationPage = () => {
  const {isLoaded, user} = useUser();
  const navigate = useNavigate();
  const syncAttempt = useRef(false)

    useEffect( () => {
      const syncUser = async () => {
      if(!user || !isLoaded || syncAttempt.current) return;
      syncAttempt.current = true;
      try{
        await AxiosInstance.post('/api/auth', {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            imageUrl: user.imageUrl});
      }catch(err){
            console.error(`Error syncing user: ${err}`);
      }
      finally{
          navigate("/")
      }
    }
    syncUser();

    },
    [user, isLoaded, navigate])
    return (
    		<div className='h-screen w-full bg-black flex items-center justify-center'>
          <Card className='w-[90%] max-w-md bg-zinc-900 border-zinc-800'>
            <CardContent className='flex flex-col items-center gap-4 pt-6'>
              <Loader className='size-6 text-emerald-500 animate-spin' />
              <h3 className='text-zinc-400 text-xl font-bold'>Logging you in</h3>
              <p className='text-zinc-400 text-sm'>Redirecting...</p>
            </CardContent>
          </Card>
        </div>
  )
  }
  


export default AuthenticationPage