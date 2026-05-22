'use server';

import { revalidatePath } from "next/cache";
import { getBaseUrl } from "@/lib/base-url";
import type { Project } from "@/lib/db";

const apiUrl = `${getBaseUrl()}/api/projects`;

export async function addProject(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const color = String(formData.get("color") || "#3498db");

  if (!name) {
    return;
  }

  await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, color }),
  });

  revalidatePath("/dashboard");
}

export async function renameProject(formData: FormData) {
  const id = String(formData.get("id") || "");
  const newName = String(formData.get("newName") || "").trim();

  if (!id || !newName) {
    return;
  }

  const projectRes = await fetch(`${apiUrl}/${id}`, { cache: "no-store" });

  if (!projectRes.ok) {
    return;
  }

  const project = (await projectRes.json()) as Project;

  await fetch(`${apiUrl}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: newName,
      color: project.color,
    }),
  });

  revalidatePath("/dashboard");
  revalidatePath(`/projects/${id}`);
}

export async function deleteProject(formData: FormData) {
  const id = String(formData.get("id") || "");

  if (!id) {
    return;
  }

  await fetch(`${apiUrl}/${id}`, {
    method: "DELETE",
  });

  revalidatePath("/dashboard");
}