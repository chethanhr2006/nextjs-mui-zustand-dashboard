import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    user: DefaultSession["user"] & {
      id?: number;
      username?: string;
    };
  }

  interface User {
    id: number;
    username: string;
    accessToken: string;
    refreshToken?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: number;
    username?: string;
    accessToken?: string;
    refreshToken?: string;
  }
}
