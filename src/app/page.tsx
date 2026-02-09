import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/landing/hero"

export default function Home() {
    return (
        <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">
                <Hero />
                {/* Placeholder for other sections */}
                <section id="features" className="container py-20">
                    <h2 className="text-3xl font-bold text-center">Features Coming Soon</h2>
                </section>
            </main>
        </div>
    )
}
