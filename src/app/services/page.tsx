import type { Metadata } from "next";
import Link from "next/link";
import { categories, services } from "@/lib/catalog";
import { ServiceCard } from "@/components/service-card";
import { Icon } from "@/components/icons";

export const metadata: Metadata = { title: "Browse repair services" };
type SearchParams = Promise<{ q?: string; category?: string; mode?: string; sort?: string }>;

export default async function ServicesPage({ searchParams }: { searchParams: SearchParams }) {
  const { q = "", category = "", mode = "", sort = "newest" } = await searchParams;
  const term = q.trim().toLowerCase();
  const results = services.filter((service) => (!term || `${service.title} ${service.category}`.toLowerCase().includes(term)) && (!category || service.category === category) && (!mode || service.serviceMode === mode));
  if (sort === "price-asc") results.sort((a, b) => a.basePrice - b.basePrice);
  if (sort === "price-desc") results.sort((a, b) => b.basePrice - a.basePrice);

  return <><section className="page-banner"><div className="container"><span className="eyebrow">FIND YOUR FIX</span><h1>Repair services for real life.</h1><p>Explore local help for the gadgets and appliances that keep your day moving.</p></div></section><section className="section catalog-section"><div className="container"><form className="filter-panel" action="/services" method="get"><label className="search-field"><Icon name="search" /><span className="sr-only">Search services</span><input name="q" type="search" placeholder="Search for a repair..." defaultValue={q} /></label><label><span className="sr-only">Category</span><select name="category" defaultValue={category}><option value="">All categories</option>{categories.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}</select></label><label><span className="sr-only">Service mode</span><select name="mode" defaultValue={mode}><option value="">Any service mode</option><option value="Home Visit">Home Visit</option><option value="Shop Drop-off">Shop Drop-off</option></select></label><label><span className="sr-only">Sort services</span><select name="sort" defaultValue={sort}><option value="newest">Newest</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label><button type="submit" className="button button-primary">Search <Icon name="arrow" /></button></form><div className="catalog-topline"><div><h2>{category || "All services"}</h2><p>{results.length} {results.length === 1 ? "service" : "services"} found · Sample catalog preview</p></div>{(q || category || mode) && <Link href="/services" className="clear-filters">Clear filters</Link>}</div>{results.length ? <div className="service-grid">{results.map((service) => <ServiceCard key={service.id} service={service} />)}</div> : <div className="empty-state"><span><Icon name="search" /></span><h3>No repairs found</h3><p>Try a different search or remove a filter to see more services.</p><Link href="/services" className="button button-primary">View all services <Icon name="arrow" /></Link></div>}</div></section></>;
}
