import { getNote } from "@/lib/api/note"
import { REVERSE_LEVEL_MAP } from "@/lib/oprator/constants"

import Link from "next/link"

export interface Note {
    id_note : number,
    title : string,
    content : string,
    deadline : string,
    level : number
}

export default async function HomePage () {
    
    const notes: Note[] = await getNote()
    console.log(notes)
    return (
        <section className=" mt-10" >
            <h1 className="text-4xl"> Progres </h1>
             {/* Table Task (Task Rady, On Progres, Done )  */}
            {notes.map((note) => ( //  {notes.map((note) fungsi ini untuk maping array dimana mengambil secara tunggal data jika tidak menambahkan (note) dan menggunakan notes saja maka akan mengambil ke selurah data.
                <Link key={note.id_note} href={`/detail/${note.id_note}`} className="bg-blue-200 inline-block rounded-2xl mx-3 my-3 hover:scale-[1.1] duration-300 transform  ">
                    <div className="p-5">
                        <h1>{note.title}</h1>
                        <p>{note.deadline}</p>
                        <p>{REVERSE_LEVEL_MAP[note.level]}</p>
                    </div> 
                </Link>
            ))}
        </section>
    )
}