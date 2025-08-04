import { useSignIn } from '@clerk/clerk-react'
import React from 'react'
import { Button } from './ui/button';

const SignInOAuthButtons = () => {
    const {isLoaded, signIn} = useSignIn()
    if (!isLoaded) {
        return null;
    }
    const signInGoogle = () => {
        signIn.authenticateWithRedirect({
            strategy: 'oauth_google',
            redirectUrl: '/sso-callback',
            redirectUrlComplete: '/authentication'
        })
    }
    return (
    <div className=''>
        <Button variant={"secondary"} className='w-full text-white border-zinc-200 h-11' onClick={signInGoogle}>
            <img src="/google.png" alt="" className='size-5'/>
            Sign in with Google</Button>
    </div>
  )
}

export default SignInOAuthButtons