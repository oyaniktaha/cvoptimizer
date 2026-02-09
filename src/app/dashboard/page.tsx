import { Button } from "@/components/ui/button"
import { createClient } from "@/utils/supabase/server"
import Link from "next/link"
import { Plus } from "lucide-react"

export default async function DashboardPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        // Redirect handled by middleware mostly, but good to have safeguard
        return <div>Please log in</div>
    }

    const { data: cvs } = await supabase
        .from('cv_records')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">My Resumes</h1>
                    <p className="text-muted-foreground">Manage and optimize your CVs.</p>
                </div>
                <Link href="/create">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Create New
                    </Button>
                </Link>
            </div>

            {(!cvs || cvs.length === 0) ? (
                <div className="flex min-h-[400px] flex-col items-center justify-center rounded-md border border-dashed p-8 text-center animate-in fade-in-50">
                    <div className="mx-auto flex max-w-[420px] flex-col items-center justify-center text-center">
                        <h3 className="mt-4 text-lg font-semibold">No resumes created</h3>
                        <p className="mb-4 mt-2 text-sm text-muted-foreground">
                            You haven't created any resumes yet. Start by importing your LinkedIn profile.
                        </p>
                        <Link href="/create">
                            <Button>Create your first CV</Button>
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {cvs.map((cv) => (
                        <div key={cv.id} className="rounded-lg border p-4 shadow-sm transition-all hover:shadow-md">
                            <h3 className="font-semibold">{cv.target_job_title || "Untitled CV"}</h3>
                            <p className="text-xs text-muted-foreground">Last updated: {new Date(cv.updated_at).toLocaleDateString()}</p>
                            <div className="mt-4 flex gap-2">
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={`/cv/${cv.slug}`}>View</Link>
                                </Button>
                                <Button variant="ghost" size="sm" asChild>
                                    <Link href={`/editor/${cv.id}`}>Edit</Link>
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
