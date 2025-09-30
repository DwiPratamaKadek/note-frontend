
import { FaSearch } from "react-icons/fa";

export default function SearchElement () {
    return (
        <div>
            <form action="">
                <div className="flex gap-4 items-center w-full h-10 p-3 bg-white">
                    <FaSearch className="text-xl"/>
                    <input type="text" name="search" id="search" placeholder="Find your note"/>
                </div>
            </form>
        </div>
    )
}