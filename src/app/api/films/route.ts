import { NextResponse } from "next/server";
import { getFilms } from "@/lib/queries";

export async function GET() {
  const films = await getFilms();
  return NextResponse.json({ films });
}
