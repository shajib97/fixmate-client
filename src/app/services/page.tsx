import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/lib/catalog";
import { getServices } from "@/lib/service-api";
import { ServiceCard } from "@/components/service-card";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = { title: "Browse repair services" };
type Filters = {
  q?: string;
  category?: string;
  mode?: string;
  sort?: string;
  page?: string;
};
type SearchParams = Promise<Filters>;

function pageLink(filters: Filters, page: number) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters))
    if (value && key !== "page") params.set(key, value);
  params.set("page", String(page));
  return `/services?${params.toString()}`;
}

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const filters = await searchParams;
  const { q = "", category = "", mode = "", sort = "newest" } = filters;
  const result = await getServices(filters);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">FIND YOUR FIX</span>
          <h1>Repair services for real life.</h1>
          <p>
            Explore local help for the gadgets and appliances that keep your day
            moving.
          </p>
        </div>
      </section>
      <section className="section catalog-section">
        <div className="container">
          <Card className="filter-card"><form className="filter-panel" action="/services" method="get">
            <label className="search-field">
              <Icon name="search" />
              <span className="sr-only">Search services</span>
              <Input
                name="q"
                type="search"
                placeholder="Search for a repair..."
                defaultValue={q}
              />
            </label>
            <div>
              <Label htmlFor="category-filter" className="sr-only">Category</Label>
              <NativeSelect id="category-filter" name="category" defaultValue={category}>
                <NativeSelectOption value="">All categories</NativeSelectOption>
                {categories.map((item) => (
                  <NativeSelectOption key={item.name} value={item.name}>
                    {item.name}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
            <div>
              <Label htmlFor="mode-filter" className="sr-only">Service mode</Label>
              <NativeSelect id="mode-filter" name="mode" defaultValue={mode}>
                <NativeSelectOption value="">Any service mode</NativeSelectOption>
                <NativeSelectOption value="Home Visit">Home Visit</NativeSelectOption>
                <NativeSelectOption value="Shop Drop-off">Shop Drop-off</NativeSelectOption>
              </NativeSelect>
            </div>
            <div>
              <Label htmlFor="sort-filter" className="sr-only">Sort services</Label>
              <NativeSelect id="sort-filter" name="sort" defaultValue={sort}>
                <NativeSelectOption value="newest">Newest</NativeSelectOption>
                <NativeSelectOption value="price-asc">Price: low to high</NativeSelectOption>
                <NativeSelectOption value="price-desc">Price: high to low</NativeSelectOption>
              </NativeSelect>
            </div>
            <Button type="submit" className="button button-primary">
              Search <Icon name="arrow" />
            </Button>
          </form></Card>
          <div className="catalog-topline">
            <div>
              <h2>{category || "All services"}</h2>
              <p>
                {result.total} {result.total === 1 ? "service" : "services"}{" "}
                found{result.preview ? " · Sample catalog preview" : ""}
              </p>
            </div>
            {(q || category || mode) && (
              <Link href="/services" className="clear-filters">
                Clear filters
              </Link>
            )}
          </div>
          {result.items.length ? (
            <div className="service-grid">
              {result.items.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <Card className="empty-state">
              <span>
                <Icon name="search" />
              </span>
              <h3>No repairs found</h3>
              <p>
                Try a different search or remove a filter to see more services.
              </p>
              <Button asChild className="button button-primary"><Link href="/services">View all services <Icon name="arrow" /></Link></Button>
            </Card>
          )}
          {!result.preview && result.totalPages > 1 && (
            <nav className="pagination" aria-label="Service pages">
              {result.page > 1 && (
                <Button asChild variant="outline"><Link href={pageLink(filters, result.page - 1)}>Previous</Link></Button>
              )}
              <span>
                Page {result.page} of {result.totalPages}
              </span>
              {result.page < result.totalPages && (
                <Button asChild variant="outline"><Link href={pageLink(filters, result.page + 1)}>Next</Link></Button>
              )}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
