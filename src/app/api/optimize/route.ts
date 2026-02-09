
import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: Request) {
    try {
        const { linkedinData, jobDescription } = await request.json();

        if (!linkedinData || !jobDescription) {
            return NextResponse.json({ error: 'Missing data' }, { status: 400 });
        }

        const systemPrompt = `
        You are an expert CV writer and simple ATS (Applicant Tracking System) optimizer.
        Your goal is to rewrite the candidate's experience to match the job description using the STAR method.
        
        Output JSON format:
        {
            "summary": "Professional summary...",
            "skills": ["Skill 1", "Skill 2"],
            "experience": [
                {
                    "company": "Company Name",
                    "role": "Role Title",
                    "duration": "Dates",
                    "description": ["Bullet 1 (STAR)", "Bullet 2 (STAR)"]
                }
            ],
            "atsScore": 85, // Number 0-100
            "missingKeywords": ["Keyword1", "Keyword2"],
            "improvementTips": "Add more metrics..."
        }
        Return ONLY the JSON.
        `;

        const userPrompt = `
        Candidate Profile (JSON): ${JSON.stringify(linkedinData)}
        
        Target Job Description: ${jobDescription}
        
        Task: 
        1. Map LinkedIn data to standard CV structure.
        2. Rewrite bullet points to highlight relevance to the job description without lying.
        3. Calculate a hypothetical ATS match score.
        `;

        const msg = await anthropic.messages.create({
            model: "claude-3-5-sonnet-20241022",
            max_tokens: 4000,
            system: systemPrompt,
            messages: [
                { role: "user", content: userPrompt }
            ]
        });

        const content = msg.content[0].type === 'text' ? msg.content[0].text : '';

        // Extract JSON from response if wrapped in backticks
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        const jsonString = jsonMatch ? jsonMatch[0] : content;

        return NextResponse.json(JSON.parse(jsonString));

    } catch (error: any) {
        console.error('Anthropic Error:', error);
        return NextResponse.json({ error: error.message || 'Failed to optimize CV' }, { status: 500 });
    }
}
