import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-server";
import { ProfileForm } from "@/components/profile-form";

export const metadata: Metadata = { title: "Update profile" };
export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in?next=/dashboard/profile");
  return <section className="profile-section"><div className="container"><span className="eyebrow">YOUR ACCOUNT</span><h1>Update your profile.</h1><p>Keep your details up to date for repair requests and service listings.</p><ProfileForm user={user} /></div></section>;
}
