import { fetchProfessionals } from "@/lib/api";
import ProfessionalsClient from "./ProfessionalsClient";

export const dynamic = "force-dynamic";

export default async function ProfessionalsPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const professionals = await fetchProfessionals();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Find Professionals</h1>
          <p>Browse our directory of verified legal professionals</p>
        </div>
      </section>
      <section className="content-section" style={{ paddingTop: 8 }}>
        <ProfessionalsClient professionals={professionals} initialQuery={searchParams.q ?? ""} />
      </section>
    </>
  );
}
