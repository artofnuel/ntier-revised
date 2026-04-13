import { createClient } from '@/lib/supabase/server';
import { sendContactNotification } from '@/lib/resend';
import { NextResponse } from 'next/server';
import * as z from 'zod';

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  organization: z.string().optional(),
  message: z.string().min(10),
});

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Validate request
    const validatedData = contactSchema.parse(body);

    const supabase = createClient();

    // 1. Save to Supabase (ntier.contact_submissions)
    const { error: dbError } = await supabase
      .from('contact_submissions')
      .insert({
        name: validatedData.name,
        email: validatedData.email,
        organization: validatedData.organization,
        message: validatedData.message
      });

    if (dbError) {
      console.error('Database error:', dbError);
      return NextResponse.json({ error: 'Failed to save submission' }, { status: 500 });
    }

    // 2. Send Email via Resend
    try {
      await sendContactNotification(validatedData);
    } catch (emailError) {
      console.error('Email error:', emailError);
      // We still return success since it's saved to DB
    }

    return NextResponse.json({ success: true, message: 'Submission received' }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.errors }, { status: 422 });
    }
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
