import type { NextAuthConfig } from "next-auth";
import { prisma } from "@/lib/prisma";
import { isAdminEmail } from "@/lib/admin";

// A signed-in session is re-checked against the database at most this often.
const SESSION_CHECK_MS = 60 * 1000;

export const authConfig = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [],
  callbacks: {
    jwt: async ({ token, user, account }) => {
      if (user) {
        token.id = user.id;
        token.role = user.role ?? "USER";
        try {
          if (user.id) {
            const record = await prisma.user.findUnique({
              where: { id: user.id },
              select: {
                id: true,
                email: true,
                emailVerified: true,
                sessionVersion: true,
                role: true,
                locale: true,
              },
            });
            if (record) {
              let role = record.role;
              // The configured admin address is trusted once its owner has proved
              // control of the inbox, either by verifying the address or by signing
              // in with Google. A password sign-up alone is never enough.
              const provedInbox = Boolean(record.emailVerified) || account?.provider === "google";
              if (provedInbox && role !== "ADMIN" && isAdminEmail(record.email)) {
                await prisma.user.update({ where: { id: record.id }, data: { role: "ADMIN" } });
                role = "ADMIN";
              }
              token.sv = record.sessionVersion;
              token.role = role;
              token.locale = record.locale;
            }
          }
        } catch (error) {
          console.error("Could not read the session version at sign-in", error);
        }
        token.checkedAt = Date.now();
        return token;
      }

      const now = Date.now();
      const lastChecked = typeof token.checkedAt === "number" ? token.checkedAt : 0;
      if (now - lastChecked < SESSION_CHECK_MS) return token;

      try {
        const record = token.id
          ? await prisma.user.findUnique({
              where: { id: token.id as string },
              select: {
                id: true,
                email: true,
                emailVerified: true,
                sessionVersion: true,
                role: true,
                locale: true,
              },
            })
          : null;

        // The account was deleted or its password was reset: end this session.
        if (!record) return null;

        // Sessions created before this feature have no version yet, so they count as version 0.
        const tokenVersion = typeof token.sv === "number" ? token.sv : 0;
        if (record.sessionVersion !== tokenVersion) return null;

        token.sv = tokenVersion;
        // Accounts that verified this address before the role rule existed become
        // administrators here, so an existing owner account repairs itself.
        if (record.emailVerified && record.role !== "ADMIN" && isAdminEmail(record.email)) {
          await prisma.user.update({ where: { id: record.id }, data: { role: "ADMIN" } });
          token.role = "ADMIN";
        } else {
          token.role = record.role;
        }
        token.locale = record.locale;
        token.checkedAt = now;
      } catch (error) {
        // Do not sign everyone out because of a temporary database problem.
        console.error("Session check failed", error);
      }

      return token;
    },
    session: async ({ session, token }) => {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as "USER" | "ADMIN";
        session.user.locale = (token.locale as string | undefined) ?? "en";
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
