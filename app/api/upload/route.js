import { createAdminClient } from '@/lib/supabase/server';
import { getSession } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const supabase = createAdminClient();

    const { filename, contentType } = await request.json();

    const { data, error } = await supabase.storage
      .from('ntier-assets')
      .createSignedUploadUrl(`uploads/${Date.now()}-${filename}`);

    if (error) throw error;

    return NextResponse.json({ 
      uploadUrl: data.signedUrl,
      publicUrl: data.signedUrl.split('?')[0] // This is a simplification; usually you get the public URL differently
    });
  } catch (error) {
    console.error('Upload API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
