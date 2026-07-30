import { NextResponse } from "next/server";
import { FILMS } from "@/lib/mock-data";

// Placeholder API — swap the mock-data import for a Prisma query
// (see src/lib/db.ts and prisma/schema.prisma) once the database is live.
export async function GET() {
  return NextResponse.json({ films: FILMS });
}
