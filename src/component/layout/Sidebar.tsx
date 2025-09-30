"use client"


import Link from "next/link"
import { useState } from "react"
import { usePathname } from "next/navigation"

import { FaHome, FaNode, FaPlusCircle, FaTasks, FaBars, FaPeopleArrows } from "react-icons/fa";

import SideMenu from "../element/SideMenu";



export default function Sidebar () {
    const[isOpen, setIsOpen] = useState(true)
    const pathName = usePathname();

    return (
            <div className={`h-screen bg-white shadow-sm rounded-r-xl border-r-gray-400 relative duration-300 ${isOpen ? "w-64" : "w-20"}`}>
                <div className="flex flex-col justify-center items-center gap-5 mt-10">
                    {/* =========== Logo =================== */}
                    <div >
                        <FaPeopleArrows className="text-5xl"/>
                    </div>
                    <div className={`bg-gray-200 h-0.5  rounded-2xl duration-300 ${isOpen ? "w-52" : "w-14"}`}/>
                    {/* =========== Side Bar Items =================== */}
                    <div className="flex flex-col duration-300">
                        <SideMenu href="/home" icon={FaHome} label="Home" isOpen={isOpen}/>
                        <SideMenu href="/home" icon={FaNode} label="Home" isOpen={isOpen}/>
                        <SideMenu href="/home" icon={FaPlusCircle} label="Home" isOpen={isOpen}/>
                        <SideMenu href="/home" icon={FaTasks} label="Home" isOpen={isOpen}/>
                    </div>  
                    <div className="bottom-0">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-xl "
                        >
                            <FaBars></FaBars>
                        </button>
                        
                    </div>
                </div>
            </div>
    )    
}