
import { createClient } from "@/utils/supabase/server"
import { notFound, redirect } from "next/navigation"
import { ProfessionalTemplate } from "@/components/cv-templates/professional"

export default async function CVPage({ params }: { params: { slug: string } }) {
    const supabase = await createClient()

    // 1. Fetch CV record by slug
    const { data: cv } = await supabase
        .from('cv_records')
        .select('*, profiles:user_id (subscription_status, trial_ends_at)')
        .eq('slug', params.slug)
        .single()

    if (!cv) {
        return notFound()
    }

    // 2. Check Logic
    const ownerProfile = cv.profiles;
    const isOwner = (await supabase.auth.getUser()).data.user?.id === cv.user_id;

    // If not public and not owner, 404
    if (!cv.is_public && !isOwner) {
        return notFound()
    }

    // 3. Subscription/Trial Check
    // Logic: If subscription is NOT active, check trial.
    if (ownerProfile?.subscription_status !== 'active') {
        const trialEnds = new Date(ownerProfile?.trial_ends_at);
        const now = new Date();

        if (now > trialEnds) {
            // Expired.
            // If owner, redirect to upgrade with message.
            if (isOwner) {
                return redirect('/upgrade?reason=expired')
            } else {
                // If public viewer, show "Link Expired" page or similar.
                // For now, redirect to specialized page or simple text.
                return (
                    <div className="flex h-screen items-center justify-center flex-col gap-4">
                        <h1 className="text-2xl font-bold">This CV Link has Expired</h1>
                        <p>The owner's trial has ended.</p>
                    </div>
                )
            }
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8 print:p-0 print:bg-white">
            {/* Render Template (for now hardcoded to Professional) */}
            <ProfessionalTemplate profile={cv.raw_linkedin_data} optimization={cv.optimized_content} />

            {/* Helper bar for owner */}
            {isOwner && (
                <div className="fixed bottom-4 right-4 bg-black text-white px-4 py-2 rounded shadow-lg print:hidden">
                    <p className="text-sm">You are viewing your public link.</p>
                </div>
            )}
        </div>
    )
}
