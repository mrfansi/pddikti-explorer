import { pddiktiFetch } from "@/lib/pddikti-client";
import type { MahasiswaDetail } from "@/types/pddikti";
import type { Metadata } from "next";
import { GraduationCap } from "lucide-react";
import MahasiswaDetailClient from "./client";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const data = await pddiktiFetch<MahasiswaDetail>(`/detail/mhs/${id}`);
    return { title: `${data.nama} — PDDikti Explorer` };
  } catch {
    return { title: "Mahasiswa — PDDikti Explorer" };
  }
}

export default async function MahasiswaDetailPage({ params }: Props) {
  const { id } = await params;
  let data: MahasiswaDetail;

  try {
    data = await pddiktiFetch<MahasiswaDetail>(`/detail/mhs/${id}`);
  } catch {
    return (
      <div className="text-center py-20 text-muted-foreground">
        <GraduationCap className="h-16 w-16 mx-auto mb-4 opacity-30" />
        <h1 className="text-xl font-semibold text-foreground">
          Data Tidak Ditemukan
        </h1>
        <p className="mt-1">Mahasiswa dengan ID tersebut tidak ditemukan.</p>
      </div>
    );
  }

  // Fallback for fields that might have different names in API vs Type
  // Ensure 'prodi' has value
  if (!data.prodi && (data as any).nama_prodi) {
    data.prodi = (data as any).nama_prodi;
  }

  // Ensure 'tanggal_masuk' has value
  if (!data.tanggal_masuk && (data as any).mulai_semester) {
    data.tanggal_masuk = (data as any).mulai_semester;
  }

  return <MahasiswaDetailClient data={data} />;
}
