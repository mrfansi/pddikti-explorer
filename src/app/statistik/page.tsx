import { pddiktiFetch } from "@/lib/pddikti-client";
import type { StatBookItem } from "@/types/pddikti";
import { StatistikClient } from "./client";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Statistik Nasional — PDDikti Explorer",
  description: "Dashboard statistik pendidikan tinggi Indonesia dari PDDikti.",
};

// Each stat-book endpoint returns { data: [...], year } with different field names.
// This maps each slug to the label and value field names in the response.
const FIELD_MAP: Record<string, { label: string; value: string }> = {
  "mahasiswa-status": { label: "status", value: "jumlah_mhs" },
  "mahasiswa-jenjang": { label: "nama_jenjang", value: "jumlah_mhs" },
  "mahasiswa-jenis-kelamin": { label: "jenis_kelamin", value: "jumlah_mhs" },
  "dosen-keaktifan": { label: "status_keaktifan", value: "jumlah_dosen" },
  "dosen-jenjang": { label: "jenjang_dosen", value: "jumlah_dosen" },
  "dosen-ikatan": { label: "ikatan_kerja", value: "jumlah_dosen" },
  "dosen-jenis-kelamin": { label: "jenis_kelamin", value: "jumlah" },
  "pt-bentuk": { label: "nama_bentuk", value: "jumlah_pt" },
  "pt-akreditasi": { label: "nm_akred", value: "jumlah_pt" },
  "prodi-bidang-ilmu": { label: "kelompok_bidang", value: "jumlah_prodi" },
};

async function fetchStatBook(slug: string): Promise<StatBookItem[]> {
  try {
    const raw = await pddiktiFetch<{ data?: unknown[] } | unknown[]>(
      `/stat-book/${slug}`,
    );
    const items = Array.isArray(raw)
      ? raw
      : Array.isArray((raw as { data?: unknown[] }).data)
        ? (raw as { data: unknown[] }).data
        : [];
    const fields = FIELD_MAP[slug] ?? { label: "nama", value: "jumlah" };

    return items
      .map((item) => {
        const obj = item as Record<string, unknown>;
        return {
          nama: String(obj[fields.label] ?? "—").trim(),
          jumlah: Number(obj[fields.value]) || 0,
        };
      })
      .filter((item) => item.nama && item.nama !== "—");
  } catch {
    return [];
  }
}

export default async function StatistikPage() {
  const [
    mhsStatus,
    mhsJenjang,
    mhsGender,
    dosenKeaktifan,
    dosenJenjang,
    dosenIkatan,
    dosenGender,
    ptBentuk,
    ptAkreditasi,
    prodiBidang,
  ] = await Promise.all([
    fetchStatBook("mahasiswa-status"),
    fetchStatBook("mahasiswa-jenjang"),
    fetchStatBook("mahasiswa-jenis-kelamin"),
    fetchStatBook("dosen-keaktifan"),
    fetchStatBook("dosen-jenjang"),
    fetchStatBook("dosen-ikatan"),
    fetchStatBook("dosen-jenis-kelamin"),
    fetchStatBook("pt-bentuk"),
    fetchStatBook("pt-akreditasi"),
    fetchStatBook("prodi-bidang-ilmu"),
  ]);

  return (
    <StatistikClient
      data={{
        mhsStatus,
        mhsJenjang,
        mhsGender,
        dosenKeaktifan,
        dosenJenjang,
        dosenIkatan,
        dosenGender,
        ptBentuk,
        ptAkreditasi,
        prodiBidang,
      }}
    />
  );
}
