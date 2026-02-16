import { pddiktiFetch } from "@/lib/pddikti-client";
import type {
  DosenProfile,
  DosenPenelitian,
  DosenPengabdian,
  DosenKarya,
  DosenPaten,
  DosenTeachingHistory,
  DosenStudyHistory,
  DosenBimbingan,
  DosenPengujian,
} from "@/types/pddikti";
import { DosenDetailClient } from "./client";
import type { Metadata } from "next";
import { Users } from "lucide-react";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const data = await pddiktiFetch<DosenProfile>(`/dosen/profile/${id}`);
    return { title: `${data.nama_dosen} — Dosen | PDDikti Explorer` };
  } catch {
    return { title: "Dosen — PDDikti Explorer" };
  }
}

export default async function DosenDetailPage({ params }: Props) {
  const { id } = await params;

  // Fetch main profile and portfolio data using URL ID (standard endpoints)
  const [profile, penelitian, pengabdian, karya, paten, teaching, study] =
    await Promise.all([
      pddiktiFetch<DosenProfile>(`/dosen/profile/${id}`),
      pddiktiFetch<DosenPenelitian[]>(
        `/dosen/portofolio/penelitian/${id}`,
      ).catch(() => []),
      pddiktiFetch<DosenPengabdian[]>(
        `/dosen/portofolio/pengabdian/${id}`,
      ).catch(() => []),
      pddiktiFetch<DosenKarya[]>(`/dosen/portofolio/karya/${id}`).catch(
        () => [],
      ),
      pddiktiFetch<DosenPaten[]>(`/dosen/portofolio/paten/${id}`).catch(
        () => [],
      ),
      pddiktiFetch<DosenTeachingHistory[]>(
        `/dosen/teaching-history/${id}`,
      ).catch(() => []),
      pddiktiFetch<DosenStudyHistory[]>(`/dosen/study-history/${id}`).catch(
        () => [],
      ),
    ]);

  // Fetch missing data (Bimbingan, Pengujian) which require internal ID (id_sdm)
  // Use id_sdm from the profile response
  const idSdm = profile.id_sdm;
  let bimbingan: DosenBimbingan[] = [];
  let pengujian: DosenPengujian[] = [];

  if (idSdm) {
    try {
      [bimbingan, pengujian] = await Promise.all([
        pddiktiFetch<DosenBimbingan[]>(
          `/dosen/pembimbing/mahasiswa/${idSdm}`,
        ).catch(() => []),
        pddiktiFetch<DosenPengujian[]>(
          `/dosen/penguji/mahasiswa/${idSdm}`,
        ).catch(() => []),
      ]);
    } catch {
      // Ignore errors for optional data
    }
  }

  return (
    <DosenDetailClient
      profile={profile}
      penelitian={penelitian}
      pengabdian={pengabdian}
      karya={karya}
      paten={paten}
      teaching={teaching}
      study={study}
      bimbingan={bimbingan}
      pengujian={pengujian}
    />
  );
}
