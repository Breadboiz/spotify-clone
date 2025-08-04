import type { Song } from "@/types";
import { create } from "zustand";

interface PlayerStore {
    currentSong: Song | null,
    isPlaying: boolean | null,
    queue: Song[] ,
    currentIndex: number,

    initializeQueue: (songs: Song[]) => void,
    playALbums: (songs: Song[], startIndex?: number) => void,
    setCurrentSong: (song: Song | null) => void,
    togglePlay: () => void,
    playNext: () => void,
    playPrevious: () => void
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
    currentSong: null,
    isPlaying:  false,
    queue: [],
    currentIndex: -1,

    initializeQueue: (songs: Song[]) => {
        set(
            {
                queue: songs,
                currentIndex: get().currentIndex === -1 ? 0 : get().currentIndex,
                currentSong: get().currentSong || songs[0], 
            }
        )
    },
    playALbums: (songs: Song[], startIndex = 0) => {
        if(songs.length === 0) return
        const song = songs[startIndex]
        set({
            currentSong: song,
            queue: songs,
            currentIndex: startIndex,
            isPlaying: true
        })
    },
    setCurrentSong: (song: Song | null) => {
        if(!song) return
        const songIndex = get().queue?.findIndex(s => s._id === song._id)
        set({
            currentSong: song,
            isPlaying: true,
            currentIndex: songIndex !== -1 ? songIndex : get().currentIndex
        })
    },
    togglePlay: () => {
        const willStartPlaying = !get().isPlaying
        console.log(get())
        set({
            isPlaying: willStartPlaying
        })
    },
    playNext: () => {
        const {currentIndex, queue} = get()
        const nextIndex = currentIndex+1
        if(nextIndex < queue?.length){
            const nextSong = queue[nextIndex]
            set({
                        currentIndex: nextIndex,
                        currentSong: nextSong,
                        isPlaying: true
                })      
        }else{
            set({isPlaying: false})
        }
    },
    playPrevious: () => {
        const {currentIndex, queue} = get()
        const prevIndex = currentIndex-1
        if(prevIndex >= 0){
            const prevSong = queue[prevIndex]
            set({
                        currentIndex: prevIndex,
                        currentSong: prevSong,
                        isPlaying: true
                })      
        }else{
             set({isPlaying: false})
        }
    },
}))


