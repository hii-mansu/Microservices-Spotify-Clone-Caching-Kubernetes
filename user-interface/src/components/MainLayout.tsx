import AudioPlayer from "./AudioPlayer"
import NavBar from "./NavBar"
import SideBar from "./SideBar"
import React, { type ReactNode } from "react"

interface MainLayoutInterface{
    children : ReactNode,
}

const MainLayout : React.FC <MainLayoutInterface> = ({children}) => {
  return (
    <div className="h-screen bg-black ">
        <div className="h-[90%] flex flex-col lg:flex-row  lg:justify-evenly">
            <SideBar/>
            <div className="max-w-full m-2 px-6 pt-4 rounded bg-neutral-900 text-white overflow-auto lg:w-[75%] ">
                <NavBar/>
                {children}
            </div>
        </div>
        <AudioPlayer/>
    </div>
  )
}

export default MainLayout