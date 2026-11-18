import { categories, services, type Service } from "@/lib/catalog";

type Filters = { q?: string; category?: string; mode?: string; sort?: string; page?: string };
type ApiService = Omit<Service, "icon" | "tone" | "technicianBio">;
type ApiList = { items: ApiService[]; total: number; page: number; totalPages: number };

function apiUrl(path: string) {
  const base = process.env.FIXMATE_API_URL;
  if (!base) return null;
  return new URL(path, `${base.replace(/\/$/, "")}/`);
}

function toService(item: ApiService): Service {
  const category = categories.find((entry) => entry.name === item.category);
  return {
    ...item,
    icon: category?.icon ?? "tools",
    tone: category?.tone ?? "mint",
    technicianBio: "Technician profile details will be available soon.",
  };
}

async function apiGet<T>(url: URL): Promise<T> {
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`FixMate API returned ${response.status}`);
  return response.json() as Promise<T>;
}

export async function getFeaturedServices() {
  const url = apiUrl("api/services");
  if (!url) return { items: services.slice(0, 6), preview: true };
  url.searchParams.set("limit", "6");
  const result = await apiGet<ApiList>(url);
  return { items: result.items.map(toService), preview: false };
}

export async function getServices(filters: Filters) {
  const url = apiUrl("api/services");
  if (!url) {
    const term = (filters.q || "").trim().toLowerCase();
    const items = services.filter((service) => (!term || `${service.title} ${service.category}`.toLowerCase().includes(term)) && (!filters.category || service.category === filters.category) && (!filters.mode || service.serviceMode === filters.mode));
    if (filters.sort === "price-asc") items.sort((a, b) => a.basePrice - b.basePrice);
    if (filters.sort === "price-desc") items.sort((a, b) => b.basePrice - a.basePrice);
    return { items, total: items.length, page: 1, totalPages: 1, preview: true };
  }
  for (const [key, value] of Object.entries(filters)) if (value) url.searchParams.set(key, value);
  const result = await apiGet<ApiList>(url);
  return { ...result, items: result.items.map(toService), preview: false };
}

export async function getService(id: string) {
  const url = apiUrl(`api/services/${encodeURIComponent(id)}`);
  if (!url) return services.find((item) => item.id === id) || null;
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`FixMate API returned ${response.status}`);
  return toService(await response.json() as ApiService);
}
