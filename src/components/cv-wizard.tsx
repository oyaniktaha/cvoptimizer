"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"
import { Loader2, CheckCircle, ArrowRight, Upload } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/utils/supabase/client"

export function CVWizard() {
    const [step, setStep] = React.useState(1)
    const [loading, setLoading] = React.useState(false)
    const [linkedinUrl, setLinkedinUrl] = React.useState("")
    const [profileData, setProfileData] = React.useState<any>(null)
    const [jobDescription, setJobDescription] = React.useState("")
    const [optimizationResult, setOptimizationResult] = React.useState<any>(null)
    const [slug, setSlug] = React.useState("")

    const supabase = createClient()

    const handleImport = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/linkedin', {
                method: 'POST',
                body: JSON.stringify({ linkedinUrl }),
                headers: { 'Content-Type': 'application/json' }
            })
            const data = await res.json()
            if (res.ok) {
                setProfileData(data.data)
                setStep(2)
            } else {
                alert("Error: " + data.error)
            }
        } catch (e) {
            alert("Failed to fetch profile")
        }
        setLoading(false)
    }

    const handleOptimize = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/optimize', {
                method: 'POST',
                body: JSON.stringify({ linkedinData: profileData, jobDescription }),
                headers: { 'Content-Type': 'application/json' }
            })
            const data = await res.json()
            if (res.ok) {
                setOptimizationResult(data)

                // Save to Supabase
                const { data: { user } } = await supabase.auth.getUser()
                if (user) {
                    const newSlug = Math.random().toString(36).substring(7)
                    setSlug(newSlug)

                    await supabase.from('cv_records').insert({
                        user_id: user.id,
                        slug: newSlug,
                        raw_linkedin_data: profileData,
                        optimized_content: data,
                        target_job_title: data.role || "Optimized CV",
                        is_public: false
                    })
                }

                setStep(3)
            } else {
                alert("Error: " + data.error)
            }
        } catch (e) {
            alert("Failed to optimize")
        }
        setLoading(false)
    }

    return (
        <div className="mx-auto max-w-2xl">
            <div className="mb-8 flex justify-between">
                {[1, 2, 3].map((s) => (
                    <div key={s} className={`flex h-8 w-8 items-center justify-center rounded-full border ${step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                        {s}
                    </div>
                ))}
            </div>

            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <Card>
                            <CardHeader>
                                <CardTitle>Import LinkedIn Profile</CardTitle>
                                <CardDescription>Enter your public LinkedIn profile URL to fetch your experience.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <Input
                                        placeholder="https://www.linkedin.com/in/username"
                                        value={linkedinUrl}
                                        onChange={(e) => setLinkedinUrl(e.target.value)}
                                    />
                                    <p className="text-xs text-muted-foreground">Make sure your profile is public.</p>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button onClick={handleImport} disabled={loading || !linkedinUrl} className="w-full">
                                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Import Profile
                                </Button>
                            </CardFooter>
                        </Card>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <Card>
                            <CardHeader>
                                <CardTitle>Target Job Description</CardTitle>
                                <CardDescription>Paste the job description you are applying for.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="rounded-md bg-muted p-4">
                                        <p className="text-sm font-medium">Imported: {profileData?.firstName} {profileData?.lastName}</p>
                                        <p className="text-xs text-muted-foreground">{profileData?.headline}</p>
                                    </div>
                                    <Textarea
                                        placeholder="Paste job description here..."
                                        rows={10}
                                        value={jobDescription}
                                        onChange={(e) => setJobDescription(e.target.value)}
                                    />
                                </div>
                            </CardContent>
                            <CardFooter className="flex justify-between">
                                <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                                <Button onClick={handleOptimize} disabled={loading || !jobDescription}>
                                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Optimize CV
                                </Button>
                            </CardFooter>
                        </Card>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <Card>
                            <CardHeader>
                                <CardTitle>Optimization Complete!</CardTitle>
                                <CardDescription>Your CV has been tailored for this role.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between rounded-lg border p-4">
                                        <div>
                                            <p className="text-sm font-medium">ATS Match Score</p>
                                            <h3 className="text-2xl font-bold text-green-600">{optimizationResult?.atsScore || 85}%</h3>
                                        </div>
                                        <CheckCircle className="h-8 w-8 text-green-600" />
                                    </div>

                                    <div>
                                        <h4 className="mb-2 font-semibold">Missing Keywords Identified:</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {optimizationResult?.missingKeywords?.map((k: string) => (
                                                <span key={k} className="rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-800 dark:bg-red-900/30 dark:text-red-400">{k}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="mb-2 font-semibold">Improvement Tips:</h4>
                                        <p className="text-sm text-muted-foreground">{optimizationResult?.improvementTips}</p>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="flex justify-between">
                                <Button variant="ghost" onClick={() => setStep(2)}>Back</Button>
                                <Link href="/dashboard" className="w-full ml-4">
                                    <Button className="w-full">View Full CV</Button>
                                </Link>
                            </CardFooter>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
