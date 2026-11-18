import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-server";
import { dashboardPath } from "@/lib/auth-routes";

export default async function DashboardIndex() {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in?next=/dashboard");
  redirect(dashboardPath(user.role));
}
