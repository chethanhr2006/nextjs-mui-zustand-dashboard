import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { loginWithDummyJson } from "@/lib/api";
import type { AuthUser } from "@/types/dummyjson";

type DummyLoginResponse = Omit<AuthUser, "accessToken"> & {
  accessToken?: string;
  token?: string;
};

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET ?? "local-development-secret-change-me",
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "DummyJSON credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials.password) {
          return null;
        }

        const result = (await loginWithDummyJson(credentials.username, credentials.password)) as DummyLoginResponse;
        const accessToken = result.accessToken ?? result.token;

        if (!accessToken) {
          return null;
        }

        return {
          id: result.id,
          name: `${result.firstName} ${result.lastName}`,
          email: result.email,
          image: result.image,
          username: result.username,
          accessToken,
          refreshToken: result.refreshToken,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = Number(user.id);
        token.username = user.username;
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
      }

      return token;
    },
    session({ session, token }) {
      session.accessToken = token.accessToken;
      session.user.id = token.id;
      session.user.username = token.username;

      return session;
    },
  },
};
