import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { bearer } from "better-auth/plugins";
import { NextRequest } from 'next/server';
import { headers } from "next/headers"
import { db } from "@/db";

// Configure auth with conditional database connection
const authConfig = {
	database: drizzleAdapter(db, {
		provider: "sqlite" as const,
	}),
	emailAndPassword: {    
		enabled: true
	},
	plugins: [bearer()],
	// Use environment secret or fallback for development
	secret: process.env.BETTER_AUTH_SECRET || 'fallback-dev-secret-key'
};

export const auth = betterAuth(authConfig);

// Session validation helper
export async function getCurrentUser(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user || null;
}
