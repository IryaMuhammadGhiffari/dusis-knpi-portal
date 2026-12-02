import type { NextRequest } from "next/server";
import { getSession } from "@/lib/session";
import { schoolScope } from "@/lib/authz";
import { getSchoolById, listSchools } from "@/lib/repositories/schools";
import { getRecap } from "@/lib/repositories/stats";
import {
  questionnairesCsv,
  recapCsv,
  reportsStatusCsv,
  schoolsCsv,
} from "@/lib/exports";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return new Response("Silakan masuk terlebih dahulu.", { status: 401 });
  }

  const scope = schoolScope(session.user);
  const jenis = request.nextUrl.searchParams.get("jenis") ?? "ringkasan";
  const recap = await getRecap(scope);
  const stamp = new Date().toISOString().slice(0, 10);

  let csv: string;
  let filename: string;

  switch (jenis) {
    case "sekolah": {
      const schools = scope !== null
        ? [await getSchoolById(scope)].filter((school): school is NonNullable<typeof school> => Boolean(school))
        : await listSchools();
      csv = schoolsCsv(schools);
      filename = `dusis-sekolah-${stamp}.csv`;
      break;
    }
    case "laporan":
      csv = reportsStatusCsv(recap);
      filename = `dusis-status-laporan-${stamp}.csv`;
      break;
    case "kuesioner":
      csv = questionnairesCsv(recap);
      filename = `dusis-kuesioner-${stamp}.csv`;
      break;
    default:
      csv = recapCsv(recap);
      filename = `dusis-rekap-agregat-${stamp}.csv`;
  }

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
