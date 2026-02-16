import { pddiktiFetch } from "@/lib/pddikti-client";
import type { ProdiDetail, ProdiDesc } from "@/types/pddikti";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { StatCard } from "@/components/ui/stat-card";
import {
  BookOpen,
  Building2,
  Award,
  Calendar,
  Users,
  GraduationCap,
  Scale,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const data = await pddiktiFetch<ProdiDetail>(`/prodi/detail/${id}`);
    return { title: `${data.nama} — PDDikti Explorer` };
  } catch {
    return { title: "Program Studi — PDDikti Explorer" };
  }
}

export default async function ProdiDetailPage({ params }: Props) {
  const { id } = await params;

  let detail: ProdiDetail;
  try {
    detail = await pddiktiFetch<ProdiDetail>(`/prodi/detail/${id}`);
  } catch {
    return (
      <div className="text-center py-20 text-muted-foreground">
        <BookOpen className="h-16 w-16 mx-auto mb-4 opacity-30" />
        <h1 className="text-xl font-semibold text-foreground">
          Data Tidak Ditemukan
        </h1>
        <p className="mt-1">
          Program studi dengan ID tersebut tidak ditemukan.
        </p>
      </div>
    );
  }

  const [desc, numStats, rasio] = await Promise.all([
    pddiktiFetch<ProdiDesc>(`/prodi/desc/${id}`).catch(() => null),
    pddiktiFetch<{ jumlah_dosen: number; jumlah_mahasiswa: number }>(
      `/prodi/num-students-lecturers/${id}`,
    ).catch(() => ({ jumlah_dosen: 0, jumlah_mahasiswa: 0 })),
    pddiktiFetch<{ rasio: string }>(`/prodi/rasio-dosen-mahasiswa/${id}`).catch(
      () => ({
        rasio: "—",
      }),
    ),
  ]);

  const infoItems = [
    { label: "Kode Prodi", value: detail.kode, icon: BookOpen },
    { label: "Jenjang", value: detail.jenjang, icon: Award },
    { label: "Status", value: detail.status, icon: Calendar },
    { label: "Tanggal Berdiri", value: detail.tanggal_berdiri, icon: Calendar },
    { label: "Perguruan Tinggi", value: detail.nama_pt, icon: Building2 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-up">
      {/* Header */}
      <Card className="relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent" />
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">{detail.nama}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {detail.nama_pt}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              {detail.jenjang && (
                <Badge variant="outline">{detail.jenjang}</Badge>
              )}
              {detail.akreditasi && (
                <Badge className="bg-amber/10 text-amber border-amber/20">
                  Akreditasi {detail.akreditasi}
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <Separator />
        <CardContent className="pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {infoItems.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-muted">
                  <item.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-medium">{item.value || "—"}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatCard
          label="Dosen"
          value={numStats.jumlah_dosen}
          icon={<Users className="h-5 w-5" />}
          delay={1}
        />
        <StatCard
          label="Mahasiswa"
          value={numStats.jumlah_mahasiswa}
          icon={<GraduationCap className="h-5 w-5" />}
          delay={2}
        />
        <StatCard
          label="Rasio Dosen:Mhs"
          value={
            typeof rasio === "object" && "rasio" in rasio ? rasio.rasio : "—"
          }
          icon={<Scale className="h-5 w-5" />}
          delay={3}
        />
      </div>

      {/* Description */}
      {desc && (desc.deskripsi || desc.visi || desc.misi) && (
        <Card className="animate-fade-up stagger-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Deskripsi Program Studi</CardTitle>
          </CardHeader>
          <Separator />
          <CardContent className="pt-4 space-y-4">
            {desc.deskripsi && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
                  Deskripsi
                </p>
                <p className="text-sm leading-relaxed">{desc.deskripsi}</p>
              </div>
            )}
            {desc.visi && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
                  Visi
                </p>
                <p className="text-sm leading-relaxed">{desc.visi}</p>
              </div>
            )}
            {desc.misi && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
                  Misi
                </p>
                <p className="text-sm leading-relaxed whitespace-pre-line">
                  {desc.misi}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <div className="text-center">
        <Link href="/" className="text-sm text-primary hover:underline">
          ← Kembali ke pencarian
        </Link>
      </div>
    </div>
  );
}
