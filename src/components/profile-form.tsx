"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import type { AuthUser } from "@/lib/auth-server";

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
  return <form className="profile-form" onSubmit={submit}><label>Full name<input name="name" defaultValue={user.name} required /></label><label>Email<input value={user.email} readOnly /></label><label>Role<input value={user.role} readOnly /></label><label>Phone<input name="phone" defaultValue={user.phone || ""} /></label><label>Area<input name="area" defaultValue={user.area || ""} /></label><label>Bio<textarea name="bio" rows={4} defaultValue={user.bio || ""} /></label><button type="submit" className="button button-primary" disabled={busy}>{busy ? "Saving..." : "Save profile"}</button></form>;
}
