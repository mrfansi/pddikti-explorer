import { pddiktiFetch } from "@/lib/pddikti-client";
import type {
  PTDetail,
  PTCostRange,
  PTProdiStat,
  PTMahasiswaSummary,
  PTWaktuStudi,
} from "@/types/pddikti";
import { PTDetailClient } from "./client";
import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import Link from "next/link";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const data = await pddiktiFetch<PTDetail>(`/pt/detail/${id}`);
    return { title: `${data.nama_pt} — PDDikti Explorer` };
  } catch {
    return { title: "Perguruan Tinggi — PDDikti Explorer" };
  }
}

export default async function PTDetailPage({ params }: Props) {
  const { id } = await params;

  let detail: PTDetail;
  try {
    detail = await pddiktiFetch<PTDetail>(`/pt/detail/${id}`);
  } catch {
    return (
      <div className="text-center py-20 text-muted-foreground">
        <Building2 className="h-16 w-16 mx-auto mb-4 opacity-30" />
        <h1 className="text-xl font-semibold text-foreground">
          Data Tidak Ditemukan
        </h1>
        <p className="mt-1">
          Perguruan tinggi dengan ID tersebut tidak ditemukan.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block text-primary hover:underline"
        >
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  // Fetch additional data in parallel
  // Default to semester 20251 as based on current date (Feb 2026), 20251 (Ganjil 2025/2026) is the latest completed/ongoing.
  const semester = "20251";

  const [costRange, prodiStats, mahasiswaSummary, waktuStudi, rasioRes] =
    await Promise.all([
      pddiktiFetch<PTCostRange>(`/pt/cost-range/${id}`).catch(() => null),
      pddiktiFetch<PTProdiStat[]>(`/pt/prodi/${id}/${semester}`).catch(
        () => [],
      ),
      pddiktiFetch<PTMahasiswaSummary>(`/pt/mahasiswa/${id}`).catch(() => null),
      pddiktiFetch<PTWaktuStudi[]>(`/pt/waktu-studi/${id}`).catch(() => []),
      pddiktiFetch<{ rasio: string }>(`/pt/rasio/${id}`).catch(() => ({
        rasio: "—",
      })),
    ]);

  return (
    <PTDetailClient
      detail={detail}
      costRange={costRange}
      prodiStats={prodiStats}
      mahasiswaSummary={mahasiswaSummary}
      waktuStudi={waktuStudi}
      rasio={
        typeof rasioRes === "object" && "rasio" in rasioRes
          ? rasioRes.rasio
          : "—"
      }
      ptId={id}
    />
  );
}
