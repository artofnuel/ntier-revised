import { createAdminClient } from '@/lib/supabase/server';
import { getSession } from '@/lib/auth';
import { NextResponse } from 'next/server';
import * as z from 'zod';

const projectSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  domain: z.string().min(1),
  summary: z.string().max(160),
  description: z.string().optional(),
  status: z.enum(['published', 'draft']),
  featured: z.boolean().default(false),
  cover_image_url: z.string().optional(),
  display_order: z.number().int().default(0),
});

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const session = await getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const supabase = createAdminClient();

    const body = await request.json();
    const validatedData = projectSchema.parse(body);

    const { data, error } = await supabase
      .from('projects')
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
      .from('projects')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
