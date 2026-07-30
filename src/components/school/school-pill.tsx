import Link from "next/link";
import { School } from "@/types";

export function SchoolPill({ school }: { school: School }) {
  return (
    <Link href={`/schools/${school.slug}`} className="pill">
      {school.name}
    </Link>
  );
}
