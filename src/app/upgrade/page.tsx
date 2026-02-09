
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

export default function UpgradePage() {
    return (
        <div className="container flex min-h-screen items-center justify-center py-10">
            <Card className="w-full max-w-md border-primary/20 shadow-2xl">
                <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-bold">Upgrade to Pro</CardTitle>
                    <CardDescription>Your trial has expired. Continue using your CVs.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="text-center">
                        <span className="text-5xl font-extrabold">$99</span>
                        <span className="text-muted-foreground">/year</span>
                    </div>

                    <ul className="space-y-3">
                        <li className="flex items-center"><Check className="mr-2 h-4 w-4 text-green-500" /> Unlimited CV Optimization</li>
                        <li className="flex items-center"><Check className="mr-2 h-4 w-4 text-green-500" /> Permanent Public Links</li>
                        <li className="flex items-center"><Check className="mr-2 h-4 w-4 text-green-500" /> Export to PDF/Word</li>
                        <li className="flex items-center"><Check className="mr-2 h-4 w-4 text-green-500" /> Priority Support</li>
                    </ul>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" size="lg">Upgrade Now</Button>
                </CardFooter>
            </Card>
        </div>
    )
}
