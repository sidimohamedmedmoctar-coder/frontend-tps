import AddProjectForm from "./AddProjectForm";
import ProjectRow from "../components/ProjectRow";
import { getBaseUrl } from "@/lib/base-url";
import type { Project } from "@/lib/db";

async function getProjects(): Promise<Project[]> {
  const res = await fetch(`${getBaseUrl()}/api/projects`, { cache: "no-store" });
  return res.json();
}

export default async function DashboardPage() {
  const projects = await getProjects();

  return (
    <div className="shell stack">
      <section className="card" style={{ padding: "2rem" }}>
        <p className="muted" style={{ marginTop: 0 }}>
          Suivez vos projets, ajoutez de nouvelles initiatives et mettez a jour
          votre espace de travail en quelques secondes.
        </p>
        <h1 className="section-title">Vue d&apos;ensemble</h1>
        <AddProjectForm />
      </section>

      <section className="kpi">
        <div className="card">
          <strong>{projects.length}</strong>
          <p className="muted tiny">Projets actifs</p>
        </div>
        <div className="card">
          <strong>Priorites visibles</strong>
          <p className="muted tiny">Une lecture rapide de vos chantiers</p>
        </div>
        <div className="card">
          <strong>Equipe alignee</strong>
          <p className="muted tiny">Des projets simples a consulter et a mettre a jour</p>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="card" style={{ padding: "2rem" }}>
          <h2 className="section-title">Liste des projets</h2>
          <ul className="project-list">
            {projects.map((project) => (
              <ProjectRow key={project.id} project={project} />
            ))}
          </ul>
        </div>

        <aside className="card" style={{ padding: "2rem" }}>
          <h2 className="section-title">Espace equipe</h2>
          <p className="muted">
            Regroupez vos projets par priorite, renommez-les facilement et gardez
            une organisation claire au fil de l&apos;avancement.
          </p>
          <p className="tiny muted">
            Cette vue a ete pensee pour rester lisible, rapide et agreable a
            utiliser au quotidien.
          </p>
        </aside>
      </section>
    </div>
  );
}
