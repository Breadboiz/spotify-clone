import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { Outlet } from "react-router-dom"
import LeftSideBar from "./components/LeftSideBar"
import FriendActivity from "./components/FriendActivity"
import AudioPlayer from "./components/AudioPlayer"
import PlaybackControls from "./components/PlaybackControls"

const MainLayout = () => {
  const isMobile = false
  return (
    <div className='h-screen bg-black text-white flex flex-col'>
        <ResizablePanelGroup direction="horizontal">
            <AudioPlayer />
            <ResizablePanel defaultSize={20} minSize={isMobile ? 0 : 10} maxSize={30} className="bg-zinc-800">
                <LeftSideBar />
            </ResizablePanel>

            <ResizableHandle className="w-2 bg-black rounded-lg transition-colors" />

            <ResizablePanel defaultSize={isMobile ? 80 : 60}>
                <Outlet />
            </ResizablePanel>

            <ResizableHandle className="w-2 bg-black rounded-lg transition-colors" />
            
            <ResizablePanel defaultSize={20} minSize={ 0} maxSize={25} >
              <FriendActivity/>
            </ResizablePanel>
            
         </ResizablePanelGroup>
         <PlaybackControls />
    </div>
  )
}

export default MainLayout

