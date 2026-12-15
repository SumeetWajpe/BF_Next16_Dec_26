import NextAuth from "next-auth";

import { users } from "@/data/users";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email" },
        password: { label: "Password", type: "password" },
      },
      authorize(credentials) {
        const user = users.find(
          u =>
            u.email === credentials.email &&
            u.password === credentials.password,
        );
        if (!user) {
          return null;
        }
        return { id: user.id, name: user.name, email: user.email };
      },
    }),
  ],
});
