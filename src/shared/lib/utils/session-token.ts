import { getToken } from 'next-auth/jwt';

type GetTokenRequest = Parameters<typeof getToken>[0]['req'];

/**
 * Reads the NextAuth session token from either cookie name.
 *
 * NextAuth names its cookie "__Secure-next-auth.session-token" on https and "next-auth.session-token" on http.
 * `getToken` guesses which one from NEXTAUTH_URL, but on Vercel NextAuth uses the real (https) host instead,
 * so a NEXTAUTH_URL like http://localhost:3000 makes the guess wrong and the user looks logged out.
 * Trying both names works everywhere: localhost, `next start` and Vercel.
 */
export async function getSessionToken(req: GetTokenRequest) {
  const secret = process.env.NEXTAUTH_SECRET;

  return (
    (await getToken({ req, secret, secureCookie: true })) ??
    (await getToken({ req, secret, secureCookie: false }))
  );
}
