import Footer from "../Components/Footer"
import Navbar from "../Components/Navbar"
import {Outlet} from "react-router-dom"


const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f0f18] text-white">
        <Navbar/>
        <main className="flex-1">
            <Outlet/>

        </main>
        <Footer/>
        </div>
    
  )
}

export default AppLayout