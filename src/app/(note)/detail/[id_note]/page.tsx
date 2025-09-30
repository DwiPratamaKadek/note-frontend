

import { getNoteById } from "@/lib/api/note"
import { REVERSE_LEVEL_MAP } from "@/lib/oprator/constants"

export interface Note {
    id_note : number,
    title : string,
    content : string,
    deadline : string,
    created_at : string,
    level : number
}

export default async function DetailPage({params}: {params:Promise<{id_note : string}>} ) {

    const { id_note } = await params
    const data: Note = await getNoteById(id_note) 
    // const data: Note[] = await getNoteById(params.id_note) tidak menggunakan ini di karenakan kita mengambil 1 object saja kita tidak meminta arraynya. Karena params id_note
    return(
        <div>
          
                <div key={data.id_note}  className="bg-blue-200 inline-block rounded-2xl mx-3 my-3 hover:scale-[1.1] duration-300 transform  ">
                    <div className="p-5">
                        <h1>{data.title}</h1>
                        <p>{data.content}</p>
                        <p>{data.deadline}</p>
                        <p>{data.created_at}</p>
                        <p>{REVERSE_LEVEL_MAP[data.level]}</p>
                    </div> 
                </div>
        
        </div>
    )
}