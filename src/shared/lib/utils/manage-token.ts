import { encode, JWT } from "next-auth/jwt";
import { cookies, headers } from "next/headers";
import { getSessionToken } from "./session-token";

const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

// The session cookie as NextAuth names it: "__Secure-" prefixed on https (always the case on Vercel)
function sessionCookieName() {
  const isSecure = !!process.env.VERCEL || process.env.NEXTAUTH_URL?.startsWith("https://");
  return `${isSecure ? "__Secure-" : ""}next-auth.session-token`;
}

async function getToken() {
  try {
    // Reads whichever session cookie exists (http or https name, split into chunks or not).
    // next-auth only needs `cookies.getAll()` and `headers`, which Next's server helpers provide.
    const req = { cookies: cookies(), headers: headers() } as unknown as Parameters<typeof getSessionToken>[0];

    return await getSessionToken(req);
  } catch (error) {
    console.error("Error decoding token", error);

    return null;
  }
}

async function setToken(token: JWT) {
  const encodedToken = await encode({
    token,
    secret: process.env.NEXTAUTH_SECRET!,
    maxAge: MAX_AGE_SECONDS,
  });

  const name = sessionCookieName();

  cookies().set(name, encodedToken, {
    httpOnly: true,
    // Browsers drop "__Secure-" cookies that aren't marked secure
    secure: name.startsWith("__Secure-"),
    // Seconds, not milliseconds
    maxAge: MAX_AGE_SECONDS,
    path: "/",
    sameSite: "lax",
  });
}

export { getToken, setToken };
