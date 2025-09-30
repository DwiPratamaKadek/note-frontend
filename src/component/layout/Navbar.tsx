import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

export default function Navbar () {
    const pathName = usePathname()
    const router = useRouter()

    return (
        <nav className=" flex w-full bg-blue-500 justify-between items-center ">
            <h1 className="text-2xl"> Note </h1>
            <ul className="flex  mx-20 gap-7 text-2xl text-white p-3">
                <Link href="/" >
                    <li className={`${pathName === "/" ? "text-black" : "text-white"}`}> Home </li>
                </Link>
                <Link href="/home">
                    <li className={`${pathName === "/home" ? "text-black" : "text-white"}`}> note </li>
                </Link>
                <Link href="/about">
                    <li className={`${pathName === "/about" ? "text-black" : "text-white"}`}> about </li>
                </Link>
                <Link href="/contact">
                    <li className={`${pathName === "/contact" ? "text-black" : "text-white"}`}> contact </li>
                </Link>
            </ul>
            <div>
                <button 
                className="bg-white p-2 rounded-xl cursor-pointer"
                onClick={() => router.push("/add")}
                > New Note </button>
            </div>

        </nav>
    )
}