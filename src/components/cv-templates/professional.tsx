import React from 'react';

interface ProfessionalTemplateProps {
    profile: any; // Raw LinkedIn Data
    optimization: any; // Optimized AI content
}

export const ProfessionalTemplate: React.FC<ProfessionalTemplateProps> = ({ profile, optimization }) => {
    return (
        <div className="bg-white p-8 font-serif text-black shadow-lg print:shadow-none max-w-[210mm] mx-auto min-h-[297mm]">
            {/* Header */}
            <header className="border-b-2 border-gray-800 pb-4 mb-6">
                <h1 className="text-3xl font-bold uppercase tracking-wider text-center">{profile?.firstName} {profile?.lastName}</h1>
                <div className="flex justify-center flex-wrap gap-4 mt-2 text-sm">
                    {profile?.email && <span>{profile.email}</span>}
                    {profile?.phone && <span>• {profile.phone}</span>}
                    {profile?.publicIdentifier && <span>• linkedin.com/in/{profile.publicIdentifier}</span>}
                    {profile?.city && <span>• {profile.city}, {profile.countryCode}</span>}
                </div>
            </header>

            {/* Summary */}
            {optimization?.summary && (
                <section className="mb-6">
                    <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-2">Professional Summary</h2>
                    <p className="text-sm leading-relaxed">{optimization.summary}</p>
                </section>
            )}

            {/* Experience */}
            <section className="mb-6">
                <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-2">Experience</h2>
                <div className="space-y-4">
                    {optimization?.experience?.map((role: any, index: number) => (
                        <div key={index}>
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="font-bold">{role.role}</h3>
                                <span className="text-sm italic">{role.duration}</span>
                            </div>
                            <div className="flex justify-between items-baseline mb-2">
                                <span className="text-sm font-semibold">{role.company}</span>
                            </div>
                            <ul className="list-disc list-outside ml-4 text-sm space-y-1">
                                {role.description?.map((point: string, i: number) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* Education - Falling back to raw profile if not optimized */}
            {profile?.schools && profile.schools.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-2">Education</h2>
                    <div className="space-y-2">
                        {profile.schools.map((school: any, index: number) => (
                            <div key={index}>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold">{school.schoolName}</h3>
                                    <span className="text-sm italic">{school.dateRange}</span>
                                </div>
                                <p className="text-sm">{school.degreeName} {school.fieldOfStudy && `- ${school.fieldOfStudy}`}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {optimization?.skills && optimization.skills.length > 0 && (
                <section>
                    <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-2">Skills</h2>
                    <p className="text-sm leading-relaxed">{optimization.skills.join(" • ")}</p>
                </section>
            )}
        </div>
    );
};
