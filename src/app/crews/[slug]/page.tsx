import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { CREWS } from "@/lib/mock-data";

export default async function CrewDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const crew = CREWS.find((c) => c.slug === slug);
  if (!crew) notFound();

  return (
    <AppShell>
      <section>
        <div className="section-head">
          <div className="section-title">
            <h2>{crew.name}</h2>
          </div>
        </div>
        <p className="card-meta">{crew.memberCount} thành viên</p>
      </section>
    </AppShell>
  );
}
