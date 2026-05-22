import { NextResponse } from "next/server";
import { readDB, writeDB } from "@/lib/db";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const db = readDB();
  const project = db.projects.find((item) => item.id === id);

  if (!project) {
    return NextResponse.json({ message: "Project not found" }, { status: 404 });
  }

  return NextResponse.json(project);
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const body = await request.json();
  const db = readDB();
  const projectIndex = db.projects.findIndex((item) => item.id === id);

  if (projectIndex === -1) {
    return NextResponse.json({ message: "Project not found" }, { status: 404 });
  }

  db.projects[projectIndex] = {
    ...db.projects[projectIndex],
    name: body.name ?? db.projects[projectIndex].name,
    color: body.color ?? db.projects[projectIndex].color,
  };

  writeDB(db);

  return NextResponse.json(db.projects[projectIndex]);
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const db = readDB();
  const project = db.projects.find((item) => item.id === id);

  if (!project) {
    return NextResponse.json({ message: "Project not found" }, { status: 404 });
  }

  db.projects = db.projects.filter((item) => item.id !== id);
  writeDB(db);

  return NextResponse.json({ message: "Project deleted" });
}