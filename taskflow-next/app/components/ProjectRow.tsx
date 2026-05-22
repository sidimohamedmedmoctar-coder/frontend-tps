'use client';

import Link from "next/link";
import { useState } from "react";
import { deleteProject, renameProject } from "../actions/projects";
import type { Project } from "@/lib/db";

export default function ProjectRow({ project }: { project: Project }) {
  const [editing, setEditing] = useState(false);

  return (
    <li className="project-item">
      <div className="project-top">
        <div className="project-name">
          <span className="dot" style={{ background: project.color }} />
          <Link href={`/projects/${project.id}`}>{project.name}</Link>
        </div>

        <div className="project-actions">
          <button
            type="button"
            className="ghost-button"
            onClick={() => setEditing((current) => !current)}
          >
            {editing ? "Annuler" : "Renommer"}
          </button>

          <form action={deleteProject}>
            <input type="hidden" name="id" value={project.id} />
            <button type="submit" className="danger-button">
              Supprimer
            </button>
          </form>
        </div>
      </div>

      {editing ? (
        <div className="rename-box">
          <form action={renameProject} className="inline-form">
            <input type="hidden" name="id" value={project.id} />
            <input
              name="newName"
              defaultValue={project.name}
              placeholder="Nouveau nom"
              required
            />
            <button type="submit" className="button">
              Enregistrer
            </button>
          </form>
        </div>
      ) : null}
    </li>
  );
}