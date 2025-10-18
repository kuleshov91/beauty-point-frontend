import './App.css'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Home from './pages/Home'
import Search from './pages/Search'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'
import MasterProfile from './pages/MasterProfile'
import ClientProfile from './pages/ClientProfile'
import MasterAppointments from './pages/MasterAppointments'

export default function App() {
  return (
    <>
      <BrowserRouter >
        <Routes >
          <Route index element={<Home />}/>
          <Route path='/search' element={<Search />}/>
          <Route path='/profile' element={<Profile />}/>
          <Route path="/master/profile" element={<MasterProfile />} />
          <Route path="/client/profile" element={<ClientProfile />} />
          <Route path="/master-appointments" element={<MasterAppointments />} />
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}