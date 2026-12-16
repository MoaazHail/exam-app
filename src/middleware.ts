import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import { getSessionToken } from './shared/lib/utils/session-token';
import { PRIVATE_URL } from './shared/lib/constants';
import { EXAM_LOCK_COOKIE, examLockUrl, isOnLockedExam, parseExamLock } from './shared/lib/utils/exam-lock';

const AUTH_ROUTES = ['/login', '/register', '/forgot-password', '/verify-otp', '/create-password'];
const PUBLIC_ROUTES = ['/', ...AUTH_ROUTES];

export async function middleware(req: NextRequest) {
  // Get pathname
  const { pathname, origin, search } = req.nextUrl;

  // Get token from NextAuth (works with both the http and the https cookie name)
  const token = await getSessionToken(req);

  // An exam is running: keep the signed-in user on that exam until it's finished or the time is up.
  // Files from /public (they contain a dot) are let through so the exam page can still load its images.
  const examLock = token ? parseExamLock(req.cookies.get(EXAM_LOCK_COOKIE)?.value) : null;
  if (examLock && !pathname.includes('.') && !isOnLockedExam(examLock, pathname, search)) {
    return NextResponse.redirect(new URL(examLockUrl(examLock), origin));
  }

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
