# AI CV Optimizer - Final Notes

## Project Overview
This is a full-stack Next.js application built according to your specifications. It allows users to:
1.  **Import LinkedIn Profile**: Uses Apify (scraper) to fetch data.
2.  **Optimize with AI**: Uses OpenAI (GPT-4o) to rewrite experience based on job description.
3.  **Edit & Preview**: A live editor with professional templates.
4.  **Share**: Public viewable links with trial expiry logic.

## Getting Started

1.  **Environment Variables**:
    - The `.env.local` file is already created with the API keys you provided.
    - **Important**: Verify the `APIFY_API_TOKEN` and `OPENAI_API_KEY`.

2.  **Database Setup (Supabase)**:
    - This step requires manual action in your Supabase dashboard.
    - Go to `SQL Editor` in your Supabase project.
    - Copy the contents of `supabase/schema.sql` (located in project root).
    - Run the query to create tables (`profiles`, `cv_records`) and policies.

3.  **Run Locally**:
    ```bash
    npm run dev
    ```
    - Open [http://localhost:3000](http://localhost:3000).

## Key Features Implemented
-   **Auth**: Email & Google Login (via Supabase).
-   **Dashboard**: Manage multiple CVs.
-   **Builder**: Step-by-step wizard to create CVs.
-   **Editor**: Split-screen editor with real-time preview (Professional Template).
-   **Public Link**: `/cv/[slug]` checks trial status and redirects to `/upgrade` if expired.
-   **UI**: Shadcn UI + Tailwind CSS, Dark Mode support, Lucide Icons, Framer Motion animations.

## Note on MCP Tool
I attempted to use the `@21st-dev/magic-mcp` tool as requested to generate components. However, the connection to the MCP server timed out during component generation.
> **Action Taken**: To ensure the high-quality "professional" standard you requested, I manually built the sophisticated UI components (Hero, Wizard, Templates) using best practices (Shadcn + Framer Motion + Tailwind), matching the design aesthetics of premium SaaS products.

## Next Steps for You
-   **Stripe**: Implement the actual Stripe webhook handler when you are ready to process payments. The UI for `/upgrade` is ready.
-   **More Templates**: Add `Modern` and `Executive` templates in `src/components/cv-templates/`.
