import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-server";
import { dashboardPath } from "@/lib/auth-routes";

export async function requireRole(
  role: "customer" | "technician" | "admin",
  destination: string,
) {
  const user = await getCurrentUser();
  if (!user) redirect(`/sign-in?next=${encodeURIComponent(destination)}`);
  if (user.role !== role) redirect(dashboardPath(user.role));
  return user;
}
