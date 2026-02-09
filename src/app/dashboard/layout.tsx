import { SiteHeader } from "@/components/site-header"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <div className="container flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
                <aside className="fixed top-14 z-30 -ml-2 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 overflow-y-auto border-r md:sticky md:block">
                    <div className="py-6 pr-6 lg:py-8">
                        <h4 className="mb-4 text-sm font-semibold">Dashboard</h4>
                        <nav className="space-y-2">
                            <a href="/dashboard" className="block text-sm font-medium hover:underline">My CVs</a>
                            <a href="/dashboard/settings" className="block text-sm font-medium text-muted-foreground hover:underline">Settings</a>
                            <a href="/dashboard/billing" className="block text-sm font-medium text-muted-foreground hover:underline">Billing</a>
                        </nav>
                    </div>
                </aside>
                <main className="flex w-full flex-col overflow-hidden py-6 lg:py-8">
                    {children}
                </main>
            </div>
        </div>
    )
}
