import Link from "next/link";
import { notFound } from "next/navigation";
import { getBaseUrl } from "@/lib/base-url";
import type { Project } from "@/lib/db";

async function getProject(id: string): Promise<Project | null> {
  const res = await fetch(`${getBaseUrl()}/api/projects/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404) {
    return null;
  }

  return res.json();
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    notFound();
  }

  return (
    <section className="card detail-card">
      <Link href="/dashboard" className="muted tiny">
        ← Retour au dashboard
      </Link>
      <div
        style={{
          display: "flex",
          gap: "1rem",
          alignItems: "center",
          marginTop: "1rem",
        }}
      >
        <span className="dot" style={{ width: 24, height: 24, background: project.color }} />
        <div>
          <h1 style={{ margin: 0 }}>{project.name}</h1>
          <p className="muted" style={{ marginBottom: 0 }}>
            ID projet: {project.id}
          </p>
        </div>
      </div>
    </section>
  );
}