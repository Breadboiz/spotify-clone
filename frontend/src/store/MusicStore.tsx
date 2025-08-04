import { AxiosInstance } from "@/lib/AxiosInstance"
import type { Album, Song, Stats } from "@/types"
import {create} from "zustand"
import toast from "react-hot-toast"
interface MusicStore {
    songs: Song[] | null,
    albums : Album[] | null,
    currentAlbum: Album | null,
    isLoading: boolean,
    error: string | null,
    featuredSongs: Song[]  | null,
	madeForYouSongs: Song[] | null,
	trendingSongs: Song[] | null,
    stats: Stats | null,

    fetchAlbums: () => Promise<void>,
    fetchAlbumsById: (id: string) => Promise<void>,
    fetchSongs: () => Promise<void>
    fetchFeaturedSong: () => Promise<void>,
    fetchTrendingSong: () => Promise<void>,
    fetchSongMadeForYou: () => Promise<void>,
    fetchStats: () => Promise<void>,
    deleteSong: (id:string) => Promise<void>
    deleteAlbum: (id:string) => Promise<void>
}

export const useMusicStore = create<MusicStore>(
    (set) => (
        {
            songs: [],
            albums: [],
            currentAlbum: null,
            isLoading: false,
            error: null,
            featuredSongs: null,
            madeForYouSongs: null,
            trendingSongs: null,
            stats: null,
            fetchAlbums :async () => {
                set({isLoading: true, error: null})
                try {
                    const response = await AxiosInstance.get('/api/albums')
                    set({albums: response.data.metadata}) 
                }catch(err:any){
                    set({error:  err})
                }finally {
                    set({isLoading: false})
                }
            },
            fetchAlbumsById: async(id:string) => {
                set({isLoading: true, error: null})
                try{
                    const response = await AxiosInstance.get(`/api/albums/${id}`)
                    
                    set({currentAlbum:response.data.metadata})
                }catch(err:any){    
                    set({error: err})
                }finally{
                    set({isLoading: false})
                }   
            },
            fetchSongs:  async() => {
                set({isLoading: true, error: null})
                try{
                    const response = await AxiosInstance.get(`/api/songs`)
                    
                    set({songs:response.data.metadata})
                }catch(err:any){    
                    set({error: err})
                }finally{
                    set({isLoading: false})
                }   
            },
            fetchFeaturedSong: async() => {
                set({isLoading: true, error: null})
                try {
                    const response = await AxiosInstance.get('/api/songs/featured')
                    set({featuredSongs: response.data.metadata}) 
                }catch(err:any){
                    set({error:  err})
                }finally {
                    set({isLoading: false})
                }
            },

            fetchTrendingSong: async() => {
                set({isLoading: true, error: null})
                try {
                    const response = await AxiosInstance.get('/api/songs/trending')
                    set({trendingSongs: response.data.metadata}) 
                }catch(err:any){
                    set({error:  err})
                }finally {
                    set({isLoading: false})
                }
            },

            fetchSongMadeForYou: async() => {
                set({isLoading: true, error: null})
                try {
                    const response = await AxiosInstance.get('/api/songs/made-for-you')
                    set({madeForYouSongs: response.data.metadata}) 
                }catch(err:any){
                    set({error:  err})
                }finally {
                    set({isLoading: false})
                }
            },   
            
            fetchStats:  async() => {
                set({isLoading: true, error: null})
                try {
                    const response = await AxiosInstance.get('/api/admin/stats')
                    set({stats: response.data.metadata}) 
                }catch(err:any){
                    set({error:  err})
                }finally {
                    set({isLoading: false})
                }
            },
            deleteSong: async(id) => {
                set({isLoading: true, error: null})
                try {
                    await AxiosInstance.delete(`/api/admin/songs/${id}`)
                     set(state => ({
                        songs: state.songs?.filter(song => song._id !== id)
                    })) 
                    toast.success("Delete song successfully!")
                }catch(err:any){
                    set({error:  err})
                    toast.error("Something gone wrong when deleting song")
                }finally {
                    set({isLoading: false})
                }
            },
            deleteAlbum: async(id) => {
                set({isLoading: true, error: null})
                try {
                    await AxiosInstance.delete(`/api/admin/albums/${id}`)
                     set(state => ({
                        albums: state.albums?.filter(album => album._id !== id),
                        songs: state.songs?.map(song=>(
                            song.albumId === state.albums?.find(a => a._id === id)?.title ? {...song, album: null} : song
                        ))  
                    })) 
                    toast.success("Delete album successfully!")
                }catch(err:any){
                    set({error:  err})
                    toast.error("Something gone wrong when deleting album")
                }finally {
                    set({isLoading: false})
                }
            }
        }
    )
)