import { User } from "next-auth";

declare module 'next-auth' {
  interface User {
    accessToken: string;
    user: {
      _id: string;
      username: string;
      firstName: string;
      lastName: string;
      email: string;
      phone: string;
      role: string;
      isVerified: boolean;
      createdAt: string; // ISO date string
    };
  }

 /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session extends Omit<User, 'accessToken'>{
    // Declared explicitly so it overrides DefaultSession['user'] ({ name, email, image })
    user: User['user'];
  }

  /**
 * Usually contains information about the provider being used
 * and also extends `TokenSet`, which is different tokens returned by OAuth Providers.
 */
interface Account {
  /** The provider name, typically 'google' */
  provider: 'google' | string;

  /** The authentication flow type, e.g., 'oauth' */
  type: 'oauth' | string;

  /** The unique account ID from Google for this specific user (sub ID) */
  providerAccountId: string;

  /** OAuth access token granted by Google */
  access_token: string;

  /** Token expiration timestamp (in seconds since Unix epoch) */
  expires_at: number;

  /** Space-separated list of scopes granted by the user */
  scope: string;

  /** The type of token issued, usually 'Bearer' */
  token_type: 'Bearer' | string;

  /** Optional OAuth ID token payload if passed along */
  id_token?: string;
}
}
/** The OAuth profile returned from your provider */
interface Profile {
  /** The Issuer Identifier for the Issuer of the response. Always https://accounts.google.com */
  iss: string;
  
  /** Authorized party - the Client ID that the ID token was issued to. */
  azp: string;
  
  /** Audience - intended recipient of the token (matches your Google Client ID). */
  aud: string;
  
  /** Subject - unique identifier for the Google user account. */
  sub: string;
  
  /** The user's email address. */
  email: string;
  
  /** True if the user's email address has been verified by Google. */
  email_verified: boolean;
  
  /** Access token hash. Provides verification of the access token. */
  at_hash?: string;
  
  /** The user's full name. */
  name?: string;
  
  /** URL of the user's profile picture. */
  picture?: string;
  
  /** The user's given (first) name. */
  given_name?: string;
  
  /** The user's family (last) name. */
  family_name?: string;
  
  /** Issued At Timestamp (in seconds since Unix epoch). */
  iat: number;
  
  /** Expiration Timestamp (in seconds since Unix epoch). */
  exp: number;
}

declare module 'next-auth/jwt' {
  // Module augmentation must use an interface, even with no extra members
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface JWT extends User { }
}
