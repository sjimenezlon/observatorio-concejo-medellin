import { NextResponse } from "next/server";
import { getIniciativaById } from "@/lib/supabase/queries";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const iniciativa = await getIniciativaById(id);
    return NextResponse.json(iniciativa);
  } catch {
    return NextResponse.json({ error: "Iniciativa no encontrada" }, { status: 404 });
  }
}
