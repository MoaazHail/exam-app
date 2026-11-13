import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { PRIVATE_URL } from './shared/lib/constants';

const AUTH_ROUTES = ['/login', '/register', '/forgot-password', '/verify-otp', '/create-password'];
const PUBLIC_ROUTES = ['/', ...AUTH_ROUTES];

export async function middleware(req: NextRequest) {
  // Get pathname
  const { pathname, origin } = req.nextUrl;

  // Get token from NextAuth
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // Route is protected
  if (!PUBLIC_ROUTES.includes(pathname)) {
    // Authenticated
    if (token) return NextResponse.next();

    // Unauthenticated
    const redirectUrl = new URL('/login', origin);

    redirectUrl.searchParams.set('callbackUrl', pathname);

    return NextResponse.redirect(redirectUrl);
  }

  // Route is auth routes
  if(!AUTH_ROUTES.includes(pathname)) return NextResponse.next();

  if(!token) return NextResponse.next();

  return NextResponse.redirect(new URL(PRIVATE_URL.DIPLOMAS, origin));
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
