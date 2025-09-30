// =========================== Tidak menggunakan docker ===========================
const PORT = 3002
const BACKEND_URL = `http://localhost:${PORT}`
// ============================ Menggunakan Docker ================================
// const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL; 

export async function getNote() {
    const res = await fetch(`${BACKEND_URL}/api/note/`) 
    if(!res.ok){
        throw new Error('Gagal Mengambil data note')
    }
    return res.json()
}

export async function getNoteById(id_note: string){
    const res = await fetch(`${BACKEND_URL}/api/note/${id_note}`)
    if(!res.ok){
        throw new Error(`Gagal Mengambil data note ${id_note}`)
    }
    return res.json()
}

export async function createNote(postData: string){
    const res = await fetch(`${BACKEND_URL}/api/note/`, {
        method : 'POST',
        headers : {
            'Content-type' : 'application/json',
        },
        body : postData
    })
    if(!res.ok){
        throw new Error(`Gagal Mengambil data note `)
    }
    return res.json()
}

export async function updateNote(id_note: string, postData: string){
    const res = await fetch(`${BACKEND_URL}/api/note/${id_note}`, {
        method : 'PUT',
        headers : {
            'Content-type' : 'application/json',
        },
        body : JSON.stringify(postData)
    })
    if(!res.ok){
        throw new Error(`Gagal Mengambil data note `)
    }
    return res.json()
}

export async function deleteNote(id_note: string){
    const res = await fetch(`${BACKEND_URL}/api/note/${id_note}`, {
        method : 'DELETE',
    })
    if(!res.ok){
        throw new Error(`Gagal Mengambil data note `)
    }
    return res.status
}