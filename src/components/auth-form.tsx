"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { dashboardPath } from "@/lib/auth-routes";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

type Mode = "sign-in" | "sign-up";
type Fields = "name" | "email" | "password";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [role, setRole] = useState<"customer" | "technician">("customer");
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const [busy, setBusy] = useState(false);
  const signingUp = mode === "sign-up";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim().toLowerCase();
    const password = String(data.get("password") || "");
    const nextErrors: Partial<Record<Fields, string>> = {};
    if (signingUp && !name) nextErrors.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (!password) nextErrors.password = "Enter your password.";
    else if (signingUp && (password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password))) nextErrors.password = "Use 6+ characters with uppercase and lowercase letters.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setBusy(true);
    try {
      const result = signingUp
        ? await authClient.signUp.email({ name, email, password, role })
        : await authClient.signIn.email({ email, password });
      if (result.error) {
        toast.error(result.error.message || (signingUp ? "Could not create your account." : "Could not sign in."));
        return;
      }
      const session = await authClient.getSession();
      const userRole = session.data?.user?.role || (signingUp ? role : "customer");
      const requested = new URLSearchParams(window.location.search).get("next");
      const destination = !signingUp && requested?.startsWith("/") && !requested.startsWith("//") ? requested : dashboardPath(userRole);
      toast.success(signingUp ? "Account created successfully." : "Welcome back!");
      router.replace(destination);
      router.refresh();
    } catch {
      toast.error("Cannot reach the authentication server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth-section">
      <Card className="auth-card">
        <CardHeader className="auth-head px-0">
          <span className="step-icon"><Icon name={signingUp ? "tools" : "shield"} /></span>
          <span className="eyebrow">{signingUp ? "JOIN FIXMATE" : "WELCOME BACK"}</span>
          <h1>{signingUp ? "Create your account." : "Sign in to FixMate."}</h1>
          <p>{signingUp ? "Choose how you will use FixMate and get started." : "Pick up where you left off and keep your repairs moving."}</p>
        </CardHeader>
        <CardContent className="px-0">
          <form onSubmit={submit} noValidate>
            {signingUp && <>
              <Label className="auth-label" htmlFor="auth-name">Full name</Label>
              <Input id="auth-name" name="name" autoComplete="name" placeholder="Your full name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
              <span id="name-error" className="field-error">{errors.name}</span>
            </>}
            <Label className="auth-label" htmlFor="auth-email">Email address</Label>
            <Input id="auth-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
            <span id="email-error" className="field-error">{errors.email}</span>
            <Label className="auth-label" htmlFor="auth-password">Password</Label>
            <Input id="auth-password" name="password" type="password" autoComplete={signingUp ? "new-password" : "current-password"} placeholder={signingUp ? "6+ characters, upper and lowercase" : "Your password"} aria-invalid={!!errors.password} aria-describedby={errors.password ? "password-error" : undefined} />
            <span id="password-error" className="field-error">{errors.password}</span>
            {signingUp && <fieldset className="role-choice">
              <legend>I am joining as a</legend>
              <RadioGroup value={role} onValueChange={(value) => setRole(value as "customer" | "technician")} className="col-span-2 grid grid-cols-2 gap-2">
                <Label className={role === "customer" ? "selected" : ""} htmlFor="role-customer"><RadioGroupItem id="role-customer" value="customer" /><strong>Customer</strong><small>Find and request repairs</small></Label>
                <Label className={role === "technician" ? "selected" : ""} htmlFor="role-technician"><RadioGroupItem id="role-technician" value="technician" /><strong>Technician</strong><small>Offer your repair services</small></Label>
              </RadioGroup>
            </fieldset>}
            <Button className="button button-primary auth-submit" disabled={busy} type="submit">{busy ? "Please wait..." : signingUp ? "Create account" : "Sign in"} <Icon name="arrow" /></Button>
          </form>
          <p className="auth-switch">{signingUp ? "Already have an account?" : "New to FixMate?"} <Link href={signingUp ? "/sign-in" : "/sign-up"}>{signingUp ? "Sign in" : "Create an account"}</Link></p>
        </CardContent>
      </Card>
    </section>
  );
}
