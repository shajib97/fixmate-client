"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import type { AuthUser } from "@/lib/auth-server";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ProfileForm({ user }: { user: AuthUser }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    if (!name) return toast.error("Name is required.");
    setBusy(true);
    try {
      const result = await authClient.updateUser({ name, phone: String(data.get("phone") || "").trim(), area: String(data.get("area") || "").trim(), bio: String(data.get("bio") || "").trim() });
      if (result.error) return toast.error(result.error.message || "Could not update profile.");
      toast.success("Profile updated.");
      router.refresh();
    } catch {
      toast.error("Cannot reach the authentication server.");
    } finally {
      setBusy(false);
    }
  }
  return <Card className="profile-card"><form className="profile-form" onSubmit={submit}><Label htmlFor="profile-name">Full name<Input id="profile-name" name="name" defaultValue={user.name} required /></Label><Label htmlFor="profile-email">Email<Input id="profile-email" value={user.email} readOnly /></Label><Label htmlFor="profile-role">Role<Input id="profile-role" value={user.role} readOnly /></Label><Label htmlFor="profile-phone">Phone<Input id="profile-phone" name="phone" defaultValue={user.phone || ""} /></Label><Label htmlFor="profile-area">Area<Input id="profile-area" name="area" defaultValue={user.area || ""} /></Label><Label htmlFor="profile-bio">Bio<Textarea id="profile-bio" name="bio" rows={4} defaultValue={user.bio || ""} /></Label><Button type="submit" className="button button-primary" disabled={busy}>{busy ? "Saving..." : "Save profile"}</Button></form></Card>;
}
