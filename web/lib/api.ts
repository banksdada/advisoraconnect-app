export interface Professional {
  id: number;
  name: string;
  location: string;
  state: string;
  specs: string[];
  rating: number;
  reviews: number;
  price: string;
  premium: boolean;
  available: boolean;
  firm: string;
  featured: boolean;
  verified: boolean;
}

const API_URL = process.env.API_URL || "http://localhost:8000";

/** Server-side fetch (from Server Components). */
export async function fetchProfessionals(params: { featured?: boolean } = {}): Promise<Professional[]> {
  const qs = params.featured ? "?featured=true" : "";
  try {
    const res = await fetch(`${API_URL}/api/professionals${qs}`, { cache: "no-store" });
    if (!res.ok) return [];
    return (await res.json()) as Professional[];
  } catch {
    return [];
  }
}

export function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}
