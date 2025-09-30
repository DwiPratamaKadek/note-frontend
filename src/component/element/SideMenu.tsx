import Link from "next/link"
import { IconType } from "react-icons"

interface Props{
    href : string,
    icon : IconType,
    label : string,
    isOpen : boolean
     
}

export default function SideMenu({ href, icon: Icon, label, isOpen }:Props) {
    return(
        <Link
            href={href}
            className="relative flex items-center gap-2 p-2 group hover:bg-blue-200   rounded-md transition"
        >
            <Icon className="text-xl text-gray-500 group-hover:text-black"/>
            {isOpen ? 
                <span className="text-gray-500 group-hover:text-black rounded-md transition">{label}</span> : 
                <span 
                    className="absolute left-full whitespace-nowrap rounded bg-gray-800 text-white text-sm p-1 opacity-0 group-hover:opacity-100 transition"
                > {label}</span> 
            }

        </Link>
    )
}