import { type AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import type { JWT } from "next-auth/jwt";

interface UserWithRole {
  id: string;
  name: string;
  role: string;
}

interface ExtendedJWT extends JWT {
  role?: string;
}

if (!process.env.NEXTAUTH_SECRET) {
  throw new Error("NEXTAUTH_SECRET environment variable is not set");
}

export const authOptions: AuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        // mock login
        if (
          credentials?.email === "admin@example.com" &&
          credentials?.password === "admin"
        ) {
          return { id: "1", name: "Admin User", role: "admin" };
        }
        if (
          credentials?.email === "user@example.com" &&
          credentials?.password === "user"
        ) {
          return { id: "2", name: "Normal User", role: "user" };
        }
        return null;
      },
    }),
  ],

  callbacks: {
    async jwt(params) {
      const { token, user } = params;
      const extendedToken = token as ExtendedJWT;
      if (user) {
        const userWithRole = user as UserWithRole;
        extendedToken.role = userWithRole.role;
      }
      return extendedToken;
    },
    async session(params) {
      const { session, token } = params;
      const extendedToken = token as ExtendedJWT;
      if (extendedToken && session.user) {
        (session.user as { role?: string }).role = extendedToken.role;
      }
      return session;
    },
  },
};

