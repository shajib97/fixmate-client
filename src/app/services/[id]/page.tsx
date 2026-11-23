import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService } from "@/lib/service-api";
import { ServiceArt } from "@/components/service-card";
import { Icon } from "@/components/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getCurrentUser } from "@/lib/auth-server";
import { RepairRequestForm } from "@/components/repair-request-form";

type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const service = await getService(id);
  return { title: service?.title || "Service not found" };
}
export default async function ServiceDetailsPage({ params }: Props) {
  const { id } = await params;
  const service = await getService(id);
  if (!service) notFound();
  const user = await getCurrentUser();
  const canBookService = /^[a-f\d]{24}$/i.test(service.id);
  const signInUrl = `/sign-in?next=${encodeURIComponent(`/services/${service.id}`)}`;
  return (
    <>
      <section className="detail-breadcrumb">
        <div className="container">
          <Link href="/services">Services</Link>
          <span>/</span>
          <span>{service.category}</span>
          <span>/</span>
          <strong>{service.title}</strong>
        </div>
      </section>
      <section className="section detail-section">
        <div className="container detail-grid">
          <div>
            <ServiceArt service={service} large />
            <div className="detail-copy">
              <span className="eyebrow">ABOUT THIS SERVICE</span>
              <h2>What this repair includes</h2>
              <p>{service.description}</p>
              <p>
                Tell the technician what is happening with your device or
                appliance when you request a repair. They can review the details
                and confirm the next step.
              </p>
            </div>
          </div>
          <Card className="detail-side" role="complementary">
            <Badge variant="secondary" className="detail-category">
              {service.category}
            </Badge>
            <h1>{service.title}</h1>
            <div className="detail-facts">
              <div>
                <Icon name="pin" />
                <span>
                  <small>Service area</small>
                  {service.serviceArea}
                </span>
              </div>
              <div>
                <Icon name="clock" />
                <span>
                  <small>Estimated time</small>
                  {service.estimatedDuration}
                </span>
              </div>
              <div>
                <Icon name="tools" />
                <span>
                  <small>Service type</small>
                  {service.serviceMode}
                </span>
              </div>
            </div>
            <Separator />
            <div className="detail-price">
              <span>Starting at</span>
              <strong>${service.basePrice}</strong>
              <small>
                Final amount is confirmed after the work is complete.
              </small>
            </div>
            <div className="detail-request">
              {!canBookService ? (
                <p>Repair requests are unavailable for preview services.</p>
              ) : !user ? (
                <Button asChild className="button button-primary">
                  <Link href={signInUrl}>Request Repair</Link>
                </Button>
              ) : user.role !== "customer" ? (
                <p>Only customers can request a repair.</p>
              ) : (
                <RepairRequestForm
                  key={service.id}
                  serviceId={service.id}
                  name={user.name}
                  email={user.email}
                  phone={user.phone}
                />
              )}
            </div>
            <Card className="technician-card">
              <Avatar size="lg" className="technician-avatar">
                <AvatarImage src={service.technicianImage || undefined} alt={service.technicianName} />
                <AvatarFallback>
                  {service.technicianName
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <small>YOUR TECHNICIAN</small>
                <strong>{service.technicianName}</strong>
                {service.technicianArea && <p>{service.technicianArea}</p>}
                {service.technicianBio && <p>{service.technicianBio}</p>}
              </div>
            </Card>
          </Card>
        </div>
      </section>
    </>
  );
}
