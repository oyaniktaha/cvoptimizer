
import { createClient } from "@/utils/supabase/server"
import { notFound } from "next/navigation"
import { CVEditor } from "@/components/cv-editor"

export default async function EditorPage({ params }: { params: { id: string } }) {
    const supabase = await createClient()

    const { data: cv } = await supabase
        .from('cv_records')
        .select('*')
        .eq('id', params.id)
        .single()

    if (!cv) {
        return notFound()
    }

    // Check ownership
    const { data: { user } } = await supabase.auth.getUser()
    if (user?.id !== cv.user_id) {
        return notFound() // Or unauthorized
    }

    return (
        <div className="flex h-screen flex-col">
            <CVEditor cv={cv} />
        </div>
    )
}
