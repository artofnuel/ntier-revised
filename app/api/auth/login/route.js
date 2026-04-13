import { createSession } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    const adminEmail = process.env.NEXT_ADMIN_EMAIL;
    const adminPass = process.env.NEXT_ADMIN_PASS;

    if (!adminEmail || !adminPass) {
      console.error('Missing NEXT_ADMIN_EMAIL or NEXT_ADMIN_PASS in environment');
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
    }

    if (email === adminEmail && password === adminPass) {
      await createSession(email);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    console.error('Login API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
