import { encode, JWT, decode } from "next-auth/jwt";
import { cookies } from "next/headers";

// Same rule NextAuth uses to name its cookie: the "__Secure-" prefix only when the site runs on https
// (NODE_ENV is not enough: `next start` on http://localhost is production but NextAuth uses the plain name)
const useSecureCookies = process.env.NEXTAUTH_URL?.startsWith("https://") ?? !!process.env.VERCEL;
const cookieName = `${useSecureCookies ? "__Secure-" : ""}next-auth.session-token`;

async function getToken(){
  const tokenCookie = cookies().get(cookieName)?.value;
  // console.log("token is reading from httpOnly cookie", tokenCookie);

  try {
    const jwt = await decode({
      token: tokenCookie,
      secret: process.env.NEXTAUTH_SECRET!,
    });

    return jwt;
  } catch (error) {
    console.error("Error decoding token", error);

    return null;
  }
}

async function setToken(token: JWT ) {
  const encodedToken = await encode({
    token,
    secret: process.env.NEXTAUTH_SECRET!,
    maxAge: 60 * 60 * 24 * 7,
  });

  cookies().set(cookieName, encodedToken, {
    httpOnly: true,
    // secure: process.env.NODE_ENV === "production",
    maxAge: 1000 * 60 * 60 * 24 * 7,
    path: "/",
    sameSite: "lax",
    expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
  });
}

export { getToken, setToken };