import Credentials from 'next-auth/providers/credentials';
import {API_HEADER} from './shared/lib/constants/index'
import { LoginResponse } from './shared/lib/types/auth';
import { NextAuthOptions } from 'next-auth';
import Google from "next-auth/providers/google";

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: '/login',
    error: '/login',
  },
  providers: [
    Credentials({
      // Credential Name
      name: 'exam-app',

      // Credential Fields
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const response = await fetch(`${process.env.API_URL}/auth/signin`,{
          method:'POST',
          body:JSON.stringify({
            email: credentials?.email,
            password: credentials?.password
          }),
          headers: {... API_HEADER}
        }) 
        const payload: ApiResponse<LoginResponse> = await response.json();
        
        // Handle Error Response
        if('code' in payload){
          throw new Error(payload.message)
        }

        return{
          accessToken: payload.token,
          id: payload.user._id,
          user: payload.user
        }
      },
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!
    })
  ],

  callbacks: {
    // On Signin and getToken Only
    jwt: ({ token, user, profile, account, trigger, session }) => {

      // Triggered by useSession().update(data) after a profile edit
      if (trigger === 'update' && session) {
        token.user = { ...token.user, ...session };
      }

      if(user){
        token.accessToken = user.accessToken;
        token.user = user.user;
      }

      if(profile){
        token.user._id = profile.sub!;
        token.user.email = profile.email!;
        token.user.username = profile.name || '';
        token.accessToken = account?.access_token ?? '';
      }
      
      return token;
    },
    // On getToken Only
    session: ({ session, token }) => {
      session.user = token.user;

      return session;
    },
  },
  
};
