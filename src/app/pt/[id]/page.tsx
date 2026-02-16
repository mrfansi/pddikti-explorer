import { pddiktiFetch } from "@/lib/pddikti-client";
import type { PTDetail } from "@/types/pddikti";
import { PTDetailClient } from "./client";
import type { Metadata } from "next";
import { Building2 } from "lucide-react";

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
    console.log("[PT DEBUG] params.id:", id);
    console.log("[PT DEBUG] endpoint:", `/pt/detail/${id}`);
    detail = await pddiktiFetch<PTDetail>(`/pt/detail/${id}`);
    console.log("[PT DEBUG] SUCCESS:", detail.nama_pt);
  } catch (err) {
    console.error("[PT DEBUG] ERROR:", err);
    return (
      <div className="text-center py-20 text-muted-foreground">
        <Building2 className="h-16 w-16 mx-auto mb-4 opacity-30" />
        <h1 className="text-xl font-semibold text-foreground">
          Data Tidak Ditemukan
        </h1>
        <p className="mt-1">
          Perguruan tinggi dengan ID tersebut tidak ditemukan.
        </p>
      </div>
    );
  }

  // Fetch additional data in parallel
  const [dosenRes, mhsRes, prodiRes, rasioRes] = await Promise.all([
    pddiktiFetch<{ jumlah_dosen: number }>(`/pt/jumlah-dosen/${id}`).catch(
      () => ({
        jumlah_dosen: 0,
      }),
    ),
    pddiktiFetch<{ jumlah_mahasiswa: number }>(
      `/pt/jumlah-mahasiswa/${id}`,
    ).catch(() => ({ jumlah_mahasiswa: 0 })),
    pddiktiFetch<{ jumlah_prodi: number }>(`/pt/jumlah-prodi/${id}`).catch(
      () => ({
        jumlah_prodi: 0,
      }),
    ),
    pddiktiFetch<{ rasio: string }>(`/pt/rasio/${id}`).catch(() => ({
      rasio: "—",
    })),
  ]);

  return (
    <PTDetailClient
      detail={detail}
      jumlahDosen={dosenRes.jumlah_dosen}
      jumlahMahasiswa={mhsRes.jumlah_mahasiswa}
      jumlahProdi={prodiRes.jumlah_prodi}
      rasio={
        typeof rasioRes === "object" && "rasio" in rasioRes
          ? rasioRes.rasio
          : "—"
      }
      ptId={id}
    />
  );
}
