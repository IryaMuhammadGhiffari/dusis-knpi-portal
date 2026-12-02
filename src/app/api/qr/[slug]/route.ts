import type { NextRequest } from "next/server";
import QRCode from "qrcode";
import { getSchoolBySlug } from "@/lib/repositories/schools";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const school = await getSchoolBySlug(slug);
  if (!school) {
    return new Response("Sekolah tidak ditemukan.", { status: 404 });
  }

  const base = (process.env.APP_URL || request.nextUrl.origin).replace(/\/+$/, "");
  const targetUrl = `${base}/s/${school.slug}`;

  const buffer = await QRCode.toBuffer(targetUrl, {
    type: "png",
    width: 640,
    margin: 2,
    errorCorrectionLevel: "M",
    color: { dark: "#2563eb", light: "#ffffff" },
  });

  const download = request.nextUrl.searchParams.get("download") === "1";

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "image/png",
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="qr-${school.slug}.png"`,
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
