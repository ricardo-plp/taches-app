import { NextRequest, NextResponse } from "next/server";
import { listTasks, addTask } from "@/lib/tasksStore";

export async function GET() {
  const data = listTasks();
  return NextResponse.json({ data });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body?.title || typeof body.title !== "string") {
      return NextResponse.json({ error: "Titre invalide" }, { status: 400 });
    }
    const created = addTask(body.title.trim());
    return NextResponse.json({ data: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }
}
