
"use client"

import { createNote } from "@/lib/api/note"
import { REVERSE_LEVEL_MAP } from "@/lib/oprator/constants"
import { title } from "process"

import { FormEvent, ReactNode, useState } from "react"



export default function AddNotePage () {
    const [ loading, setLoading ] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)

    async function handleSumbit(e : FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true)
        setError(null)
        setSuccessMessage(null)

        const formData = new FormData(e.currentTarget)
        const data = {  
            title : formData.get("title") as string,
            content : formData.get("content") as string,
            daedline : formData.get("deadlien") as string,
        }
        const jsonData = JSON.stringify(data)

        // Lakukan validasi dasar sebelum mengirim data
        if (!data.title || !data.content || !data.daedline) {
            setError("Semua kolom harus diisi.")
            setLoading(false)
            return
        }


        try {
            const res = await createNote(jsonData)
            setSuccessMessage(res.message || "Catatan berhasil disimpan!")
            e.currentTarget.reset()
        } catch (err) {
            // Pastikan err adalah Error objek
            const errorMessage =
            err instanceof Error ? err.message : "Gagal menyimpan catatan."
            setError("Gagal menyimpan: " + errorMessage)
        } finally {
            setLoading(false)
        }

    }

    return (
        <section >
            <div>
                <form onSubmit={handleSumbit}>
                    <div>
                        <input type="text" name="title" id="title" className="border-2" />
                        <textarea name="content" id="content" className="border-2"></textarea>
                        <input type="date" name="deadline" id="deadline" className="border-2"/>
                    </div>
                    <button type="submit" disabled={loading}>
                        {loading ? "Menyimpan": "Simpan"}
                    </button>
                </form>
            </div>
        </section>

    )
}