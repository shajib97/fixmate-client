"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { categories } from "@/lib/catalog";
import { apiError, type ManagedService } from "@/lib/managed-service";
import { privateApi } from "@/lib/private-api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";

export function ServiceForm({ initial, onSaved, onCancel }: {
  initial?: ManagedService;
  onSaved?: () => void;
  onCancel?: () => void;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const photo = form.get("photo");
    setBusy(true);

    try {
      let image = initial?.image || "";
      if (photo instanceof File && photo.size > 0) {
        if (!["image/jpeg", "image/png", "image/webp"].includes(photo.type))
          throw new Error("Choose a JPG, PNG, or WebP image.");
        if (photo.size > 5 * 1024 * 1024)
          throw new Error("Image must be 5 MB or smaller.");

        const uploaded = await privateApi<{ url: string }>("/api/uploads/service-image", {
          method: "POST",
          headers: { "Content-Type": photo.type },
          body: photo,
        });
        image = uploaded.url;
      }
      if (!image) throw new Error("Choose a service image.");

      const payload = {
        title: String(form.get("title") || "").trim(),
        category: String(form.get("category") || ""),
        description: String(form.get("description") || "").trim(),
        image,
        basePrice: Number(form.get("basePrice")),
        estimatedDuration: String(form.get("estimatedDuration") || "").trim(),
        serviceMode: String(form.get("serviceMode") || ""),
        serviceArea: String(form.get("serviceArea") || "").trim(),
        isAvailable: form.get("isAvailable") === "true",
      };

      await privateApi<ManagedService>(initial ? `/api/services/${initial.id}` : "/api/services", {
        method: initial ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      });

      toast.success(initial ? "Service updated and sent for approval." : "Service submitted for approval.");
      if (onSaved) onSaved();
      else router.push("/dashboard/technician/my-services");
    } catch (error) {
      toast.error(apiError(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle>{initial ? "Edit service" : "Add a repair service"}</CardTitle>
        <p className="text-sm text-muted-foreground">New and edited services need admin approval before they appear publicly.</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="service-title">Title</Label>
            <Input id="service-title" name="title" defaultValue={initial?.title} minLength={8} maxLength={100} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="service-category">Category</Label>
            <NativeSelect id="service-category" name="category" defaultValue={initial?.category || ""} className="w-full" required>
              <NativeSelectOption value="" disabled>Select a category</NativeSelectOption>
              {categories.map((category) => <NativeSelectOption key={category.name} value={category.name}>{category.name}</NativeSelectOption>)}
            </NativeSelect>
          </div>
          <div className="space-y-2">
            <Label htmlFor="service-mode">Service mode</Label>
            <NativeSelect id="service-mode" name="serviceMode" defaultValue={initial?.serviceMode || ""} className="w-full" required>
              <NativeSelectOption value="" disabled>Select a mode</NativeSelectOption>
              <NativeSelectOption value="Home Visit">Home Visit</NativeSelectOption>
              <NativeSelectOption value="Shop Drop-off">Shop Drop-off</NativeSelectOption>
            </NativeSelect>
          </div>
          <div className="space-y-2">
            <Label htmlFor="service-price">Starting price (USD)</Label>
            <Input id="service-price" name="basePrice" type="number" min="0.01" step="0.01" defaultValue={initial?.basePrice} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="service-duration">Estimated duration</Label>
            <Input id="service-duration" name="estimatedDuration" placeholder="2–3 hours" defaultValue={initial?.estimatedDuration} maxLength={80} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="service-area">Service area</Label>
            <Input id="service-area" name="serviceArea" placeholder="Dhanmondi, Dhaka" defaultValue={initial?.serviceArea} maxLength={120} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="service-availability">Availability</Label>
            <NativeSelect id="service-availability" name="isAvailable" defaultValue={initial?.isAvailable === false ? "false" : "true"} className="w-full">
              <NativeSelectOption value="true">Available</NativeSelectOption>
              <NativeSelectOption value="false">Unavailable</NativeSelectOption>
            </NativeSelect>
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="service-description">Description</Label>
            <Textarea id="service-description" name="description" rows={5} minLength={20} maxLength={2000} defaultValue={initial?.description} required />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="service-photo">Service image</Label>
            {initial?.image && <Image src={initial.image} alt={`${initial.title} current image`} width={240} height={150} className="mb-3 rounded-lg object-cover" />}
            <Input id="service-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" required={!initial} />
            <p className="text-xs text-muted-foreground">JPG, PNG, or WebP. Maximum 5 MB.</p>
          </div>
          <div className="flex gap-3 md:col-span-2">
            <Button type="submit" disabled={busy}>{busy ? "Saving..." : initial ? "Save changes" : "Submit service"}</Button>
            {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
