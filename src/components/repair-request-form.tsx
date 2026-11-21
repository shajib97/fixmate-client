"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { privateApi } from "@/lib/private-api";

type Props = {
  serviceId: string;
  name: string;
  email: string;
  phone?: string;
};

export function RepairRequestForm({ serviceId, name, email, phone }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const problemDescription = String(
      formData.get("problemDescription") ?? "",
    ).trim();

    if (problemDescription.length < 20) {
      toast.error("Describe the problem in at least 20 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      await privateApi("/api/bookings", {
        method: "POST",
        body: JSON.stringify({
          serviceId,
          phone: String(formData.get("phone") ?? "").trim(),
          address: String(formData.get("address") ?? "").trim(),
          preferredDate: String(formData.get("preferredDate") ?? ""),
          problemDescription,
        }),
      });

      setIsSubmitted(true);
      toast.success("Repair request submitted.");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Could not submit your request.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSubmitted) {
    return (
      <div className="space-y-3">
        <p>Your request was sent to the technician.</p>
        <Link href="/dashboard/customer/bookings" className="underline">
          View my bookings
        </Link>
      </div>
    );
  }

  if (!isOpen) {
    return (
      <Button className="button button-primary" onClick={() => setIsOpen(true)}>
        Request Repair
      </Button>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <Label htmlFor="repair-name">Name</Label>
        <Input id="repair-name" value={name} readOnly />
      </div>

      <div className="space-y-2">
        <Label htmlFor="repair-email">Email</Label>
        <Input id="repair-email" value={email} readOnly />
      </div>

      <div className="space-y-2">
        <Label htmlFor="repair-phone">Phone</Label>
        <Input
          id="repair-phone"
          name="phone"
          type="tel"
          defaultValue={phone}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="repair-address">Address</Label>
        <Input id="repair-address" name="address" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="repair-date">Preferred date</Label>
        <Input
          id="repair-date"
          name="preferredDate"
          type="date"
          min={today}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="repair-problem">Problem description</Label>
        <Textarea
          id="repair-problem"
          name="problemDescription"
          minLength={20}
          placeholder="Describe what is wrong with your device (at least 20 characters)."
          required
        />
      </div>

      <Button
        type="submit"
        className="button button-primary"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Submit request"}
      </Button>
    </form>
  );
}
