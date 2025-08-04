
import { Route, Routes } from 'react-router-dom'
import './App.css'
import AuthenticationPage from './Pages/Authentications/AuthenticationPage'
import HomePage from './Pages/Homepage/HomePage'
import { AuthenticateWithRedirectCallback } from '@clerk/clerk-react'
import MainLayout from './layout/MainLayout'
import ChatPage from './Pages/ChatPage/ChatPage'
import AlbumPage from './Pages/AlbumPage/AlbumPage'
import AdminPage from './Pages/AdminPage/AdminPage'
import { Toaster } from 'react-hot-toast'


function App() {

  return (
    <>
        <Routes>
            <Route path="/sso-callback" element={<AuthenticateWithRedirectCallback signUpFallbackRedirectUrl={"/authentication"}/>} />
            <Route path="/authentication" element={<AuthenticationPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route element={<MainLayout />} > 
                  <Route path="/" element={<HomePage />} />
                  <Route path="/chat" element={<ChatPage />} />
                  <Route path="/albums/:albumsId" element={<AlbumPage />} />
            </Route>
        </Routes>
        <Toaster/>
    </>
  )
}

export default App
