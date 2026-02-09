"use client"

import React, { useState } from 'react'
import { ProfessionalTemplate } from "@/components/cv-templates/professional"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { createClient } from "@/utils/supabase/client"
import { Save, Download, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { PDFDownloadLink, Document, Page, View, Text, StyleSheet } from '@react-pdf/renderer' // We might need a PDF component, for now just button placeholder

export function CVEditor({ cv }: { cv: any }) {
    const [profile, setProfile] = useState(cv.raw_linkedin_data)
    const [optimization, setOptimization] = useState(cv.optimized_content || {})
    const [saving, setSaving] = useState(false)
    const supabase = createClient()

    // Handler to update optimized content
    const updateOptimization = (field: string, value: any) => {
        setOptimization((prev: any) => ({ ...prev, [field]: value }))
    }

    const handleSave = async () => {
        setSaving(true)
        const { error } = await supabase
            .from('cv_records')
            .update({ optimized_content: optimization, updated_at: new Date() })
            .eq('id', cv.id)

        if (error) alert("Error saving")
        setSaving(false)
    }

    return (
        <div className="flex h-screen flex-col">
            {/* Toolbar */}
            <header className="flex items-center justify-between border-b px-6 py-3">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard">
                        <Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button>
                    </Link>
                    <h1 className="font-semibold">{cv.target_job_title}</h1>
                </div>
                <div className="flex gap-2">
                    <Button onClick={handleSave} disabled={saving}>
                        <Save className="mr-2 h-4 w-4" /> Save
                    </Button>
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" /> Download PDF
                    </Button>
                </div>
            </header>

            {/* Main Split View */}
            <div className="flex flex-1 overflow-hidden">
                {/* Left: Editor */}
                <div className="w-1/2 overflow-y-auto border-r bg-gray-50 p-6">
                    <div className="space-y-6">
                        <div>
                            <h3 className="mb-2 font-semibold">Professional Summary</h3>
                            <Textarea
                                value={optimization.summary || ""}
                                onChange={(e) => updateOptimization("summary", e.target.value)}
                                rows={6}
                            />
                        </div>

                        <div>
                            <h3 className="mb-2 font-semibold">Experience</h3>
                            {optimization.experience?.map((exp: any, index: number) => (
                                <div key={index} className="mb-4 rounded-md border bg-white p-4">
                                    <Input
                                        value={exp.role}
                                        onChange={(e) => {
                                            const newExp = [...optimization.experience]
                                            newExp[index].role = e.target.value
                                            updateOptimization("experience", newExp)
                                        }}
                                        className="mb-2 font-bold"
                                    />
                                    <Input
                                        value={exp.company}
                                        className="mb-2 text-sm"
                                        disabled // Assuming company doesn't change
                                    />
                                    <div className="space-y-2">
                                        {exp.description?.map((bullet: string, i: number) => (
                                            <Textarea
                                                key={i}
                                                value={bullet}
                                                onChange={(e) => {
                                                    const newExp = [...optimization.experience]
                                                    newExp[index].description[i] = e.target.value
                                                    updateOptimization("experience", newExp)
                                                }}
                                                rows={2}
                                                className="text-sm"
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right: Preview */}
                <div className="w-1/2 overflow-y-auto bg-gray-100 p-8">
                    <div className="mx-auto max-w-[210mm] shadow-xl">
                        <ProfessionalTemplate profile={profile} optimization={optimization} />
                    </div>
                </div>
            </div>
        </div>
    )
}
