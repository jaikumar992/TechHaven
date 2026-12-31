import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { query } from "./db";
const g = globalThis as typeof globalThis & { thSecret?: string };
export const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
export const { handlers, auth } = NextAuth({
  secret:
    process.env.AUTH_SECRET ||
    (!process.env.VERCEL
      ? (g.thSecret ??= crypto.randomUUID() + crypto.randomUUID())
      : undefined),
  trustHost: true,
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(c) {
        const email = String(c.email).trim().toLowerCase(),
          password = String(c.password);
        if (adminEmail && email === adminEmail) {
          if (
            !process.env.ADMIN_PASSWORD ||
            password !== process.env.ADMIN_PASSWORD
          )
            return null;
          return {
            id: email,
            name: "Administrator",
            email,
            role: "admin",
          } as const;
        }
        const [u] = await query("SELECT * FROM accounts WHERE email=?", [
          email,
        ]);
        if (!u || !(await compare(password, u.digest))) return null;
        return { id: email, name: u.name, email };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) token.staff = "role" in user && user.role === "admin";
      return token;
    },
    session({ session, token }) {
      session.user.id =
        token.staff && token.email === adminEmail ? "staff" : "customer";
      return session;
    },
  },
});
