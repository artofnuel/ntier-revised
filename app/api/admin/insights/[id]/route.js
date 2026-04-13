import { createAdminClient } from '@/lib/supabase/server';
import { getSession } from '@/lib/auth';
import { NextResponse } from 'next/server';
import * as z from 'zod';

const insightSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  category: z.string().optional(),
  excerpt: z.string().max(220),
  body: z.string().min(1),
  status: z.enum(['published', 'draft']),
  cover_image_url: z.string().optional(),
  published_at: z.string().optional(),
});

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const session = await getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const supabase = createAdminClient();

    const body = await request.json();
    const validatedData = insightSchema.parse(body);

    if (validatedData.status === 'published' && !validatedData.published_at) {
      validatedData.published_at = new Date().toISOString();
    }

    const { data, error } = await supabase
      .from('insights')
      .update(validatedData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ data });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const session = await getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const supabase = createAdminClient();

    const { error } = await supabase
      .from('insights')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
