import Link from "next/link";
import { Icon } from "@/components/icons";
import type { Service } from "@/lib/catalog";

export function ServiceArt({ service, large = false }: { service: Service; large?: boolean }) {
  return <div className={`service-art art-${service.tone}${large ? " service-art-large" : ""}`} role="img" aria-label={`${service.category} repair illustration`}><div className="art-ring art-ring-one" /><div className="art-ring art-ring-two" /><div className="art-symbol"><Icon name={service.icon} /></div><span className="art-spark art-spark-one">✦</span><span className="art-spark art-spark-two">✳</span></div>;
}

export function ServiceCard({ service }: { service: Service }) {
  return <article className="service-card"><Link href={`/services/${service.id}`} className="service-card-art-link" aria-label={`View ${service.title}`}><ServiceArt service={service} /></Link><div className="service-card-body"><div className="service-meta"><span>{service.category}</span><span>{service.serviceMode}</span></div><h3><Link href={`/services/${service.id}`}>{service.title}</Link></h3><p className="service-location"><Icon name="pin" /> {service.serviceArea}</p><div className="service-card-bottom"><div><small>Starts at</small><strong>${service.basePrice}</strong></div><Link href={`/services/${service.id}`} className="round-arrow" aria-label={`View details for ${service.title}`}><Icon name="arrow" /></Link></div></div></article>;
}
