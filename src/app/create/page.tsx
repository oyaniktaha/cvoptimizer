import { CVWizard } from "@/components/cv-wizard"

export default function CreatePage() {
    return (
        <div className="container py-10">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold">Create New CV</h1>
                <p className="text-muted-foreground">Follow the steps to generate your optimized resume.</p>
            </div>
            <CVWizard />
        </div>
    )
}
