import { NextAuthOptions } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: '/login',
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
        void credentials;
        return null;
      },
    }),
  ],

  callbacks: {
    jwt: ({ token, user }) => {
      // On Signin Only
      if (user) {
        token.email = user.email;
        token.id = user.id;
      }

      return token;
    },

    session: ({ session, token }) => {
      if (session.user?.email) {
        session.user.email = token.email;
      }

      return session;
    },
  },
};
