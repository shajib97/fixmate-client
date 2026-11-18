import { cookies } from "next/headers";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: "customer" | "technician" | "admin";
  phone?: string;
  area?: string;
  bio?: string;
};

export async function getCurrentUser(): Promise<AuthUser | null> {
  const base = process.env.FIXMATE_API_URL || process.env.NEXT_PUBLIC_FIXMATE_AUTH_URL || "http://localhost:4000";
  const cookieHeader = (await cookies()).toString();
  if (!cookieHeader) return null;
  try {
    const response = await fetch(`${base.replace(/\/$/, "")}/api/auth/get-session`, {
      headers: { cookie: cookieHeader }, cache: "no-store", signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;
    const data = await response.json() as { user?: AuthUser } | null;
    return data?.user || null;
  } catch {
    return null;
  }
}
