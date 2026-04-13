import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const SECRET = new TextEncoder().encode(
  process.env.SESSION_SECRET || 'ntier-default-secret-change-this-in-production'
);

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    const session = request.cookies.get('ntier_session')?.value;

    if (!session) {
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }

    try {
      await jwtVerify(session, SECRET, {
        algorithms: ['HS256'],
      });
      return NextResponse.next();
    } catch (error) {
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
