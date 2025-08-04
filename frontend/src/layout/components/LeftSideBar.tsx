import { buttonVariants } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import PlaylistSkeleton from '@/skeleton/PlaylistSkeleton'
import { useMusicStore } from '@/store/MusicStore'
import { SignedIn, SignIn } from '@clerk/clerk-react'
import { HomeIcon, Library, MessageCircle } from 'lucide-react'
import React, { use, useEffect } from 'react'
import { Link } from 'react-router-dom'

const LeftSideBar = () => {
  const {albums, isLoading, fetchAlbums} = useMusicStore()
	useEffect(() => {
		fetchAlbums();
	}, [fetchAlbums]);

  return (
    <div className='flex flex-col gap-2 h-full'>
        <div className='rounded-lg bg-zinc-900 p-4'>
            				<div className='space-y-2'>
                                        <Link to="/"
                                            className={cn(buttonVariants(
                                                {
                                                    variant:"ghost",
 								                    className: "w-full justify-start text-white hover:bg-zinc-800",
                                                }
                                            ))}>
                                            <HomeIcon className='mr2 size-5'/>
                                            <span className='hidden md:inline'>Home</span>
                                        </Link>
                            </div>
        </div>

        <SignedIn>
 <div className='rounded-lg bg-zinc-900 p-4'>
            				<div className='space-y-2'>
                                        <Link to="/"
                                            className={cn(buttonVariants(
                                                {
                                                    variant:"ghost",
 								                    className: "w-full justify-start text-white hover:bg-zinc-800",
                                                }
                                            ))}>
                                            <MessageCircle className='mr2 size-5'/>
                                            <span className='hidden md:inline'>Mesages</span>
                                        </Link>
                            </div>
        </div>           
        </SignedIn>

        {/* Library section */}
        <div className='flex-1 rounded-lg bg-zinc-900 p-4'>
            <div className='flex items-center justify-between mb-4'>
                <div className='flex items-center text-white px-2'>
                    <Library className='size-5 mr-2'/>
                        <span className='hidden md:inline'>Play list</span>
                </div>
            </div>
            
            <ScrollArea className='h-[calc(100vh-300px)]'>
                <div className='space-y-2'>
                    {isLoading ? (<PlaylistSkeleton/>) :
                    (albums?.map((album) => (
								<Link
									to={`/albums/${album._id}`}
									key={album._id}
									className='p-2 hover:bg-zinc-800 rounded-md flex items-center gap-3 group cursor-pointer'
								>
									<img
										src={`${album.imageUrl}`}
										alt='Playlist img'
										className='size-12 rounded-md flex-shrink-0 object-cover'
									/>

									<div className='flex-1 min-w-0 hidden md:block'>
										<p className='font-medium truncate'>{album.title}</p>
										<p className='text-sm text-zinc-400 truncate'>Album • {album.artist}</p>
									</div>
								</Link>
                    )))}
                </div>
            </ScrollArea>
        </div>
    </div>
  )
}

export default LeftSideBar



