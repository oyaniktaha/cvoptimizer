
import { sendEmail } from '@/lib/resend';
import { createClient } from '@/utils/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { subject, html } = await request.json();
    // Using the logged-in user's email as recipient
    const to = user.email;

    if (!to) {
        return NextResponse.json({ error: 'User email not found' }, { status: 400 });
    }

    const result = await sendEmail({ to, subject, html });

    if (result.success) {
        return NextResponse.json(result.data);
    } else {
        return NextResponse.json({ error: result.error }, { status: 500 });
    }
}
