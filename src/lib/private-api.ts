import { authClient } from "@/lib/auth-client";

const apiBase = (process.env.NEXT_PUBLIC_FIXMATE_AUTH_URL || "http://localhost:4000").replace(/\/$/, "");

export async function privateApi<T>(path: string, options: RequestInit = {}): Promise<T> {
  const { data, error } = await authClient.token();
  if (error || !data?.token) throw new Error("Please sign in again.");

  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${data.token}`);
  if (typeof options.body === "string") headers.set("Content-Type", "application/json");

  const response = await fetch(`${apiBase}${path}`, { ...options, headers, cache: "no-store" });
  if (response.status === 204) return undefined as T;

  const result = await response.json().catch(() => null);
  if (!response.ok) throw new Error(result?.error || `Request failed (${response.status}).`);
  return result as T;
}
