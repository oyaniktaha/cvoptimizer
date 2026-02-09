
import { ApifyClient } from 'apify-client';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { linkedinUrl } = await request.json();

        if (!linkedinUrl) {
            return NextResponse.json({ error: 'LinkedIn URL is required' }, { status: 400 });
        }

        const client = new ApifyClient({
            token: process.env.APIFY_API_TOKEN,
        });

        // Using a popular LinkedIn Scraper Actor (e.g., trudax/linkedin-profile-scraper)
        // Note: Actor usage costs credits. Ensure the account has credits.
        const run = await client.actor('trudax/linkedin-profile-scraper').call({
            profileUrls: [linkedinUrl],
            maxConcurrentScrapes: 1,
        });

        const { items } = await client.dataset(run.defaultDatasetId).listItems();

        if (!items || items.length === 0) {
            return NextResponse.json({ error: 'No profile found or profile is private' }, { status: 404 });
        }

        return NextResponse.json({ data: items[0] });

    } catch (error: any) {
        console.error('Apify Error:', error);
        return NextResponse.json({ error: error.message || 'Failed to fetch LinkedIn profile' }, { status: 500 });
    }
}
