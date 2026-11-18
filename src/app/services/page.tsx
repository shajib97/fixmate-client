import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/lib/catalog";
import { getServices } from "@/lib/service-api";
import { ServiceCard } from "@/components/service-card";
import { Icon } from "@/components/icons";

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
          <form className="filter-panel" action="/services" method="get">
            <label className="search-field">
              <Icon name="search" />
              <span className="sr-only">Search services</span>
              <input
                name="q"
                type="search"
                placeholder="Search for a repair..."
                defaultValue={q}
              />
            </label>
            <label>
              <span className="sr-only">Category</span>
              <select name="category" defaultValue={category}>
                <option value="">All categories</option>
                {categories.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">Service mode</span>
              <select name="mode" defaultValue={mode}>
                <option value="">Any service mode</option>
                <option value="Home Visit">Home Visit</option>
                <option value="Shop Drop-off">Shop Drop-off</option>
              </select>
            </label>
            <label>
              <span className="sr-only">Sort services</span>
              <select name="sort" defaultValue={sort}>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </label>
            <button type="submit" className="button button-primary">
              Search <Icon name="arrow" />
            </button>
          </form>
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
            <div className="empty-state">
              <span>
                <Icon name="search" />
              </span>
              <h3>No repairs found</h3>
              <p>
                Try a different search or remove a filter to see more services.
              </p>
              <Link href="/services" className="button button-primary">
                View all services <Icon name="arrow" />
              </Link>
            </div>
          )}
          {!result.preview && result.totalPages > 1 && (
            <nav className="pagination" aria-label="Service pages">
              {result.page > 1 && (
                <Link href={pageLink(filters, result.page - 1)}>Previous</Link>
              )}
              <span>
                Page {result.page} of {result.totalPages}
              </span>
              {result.page < result.totalPages && (
                <Link href={pageLink(filters, result.page + 1)}>Next</Link>
              )}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
