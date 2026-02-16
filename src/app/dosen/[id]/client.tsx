"use client";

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
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatCard } from "@/components/ui/stat-card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Users,
  User,
  Building2,
  BookOpen,
  Hash,
  Award,
  FlaskConical,
  Heart,
  FileText,
  Shield,
  History,
  GraduationCap,
  UserCheck,
  FileCheck,
  Briefcase,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface DosenDetailClientProps {
  profile: DosenProfile;
  penelitian: DosenPenelitian[];
  pengabdian: DosenPengabdian[];
  karya: DosenKarya[];
  paten: DosenPaten[];
  teaching: DosenTeachingHistory[];
  study: DosenStudyHistory[];
  bimbingan: DosenBimbingan[];
  pengujian: DosenPengujian[];
}

export function DosenDetailClient({
  profile,
  penelitian = [],
  pengabdian = [],
  karya = [],
  paten = [],
  teaching = [],
  study = [],
  bimbingan = [],
  pengujian = [],
}: DosenDetailClientProps) {
  const status =
    profile.status_keaktifan || profile.status_aktivitas || "Tidak Diketahui";
  const statusColor =
    status === "Aktif"
      ? "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 border-emerald-200"
      : "bg-muted text-muted-foreground";

  const infoItems = [
    { label: "NIDN", value: profile.nidn, icon: Hash },
    { label: "NIP", value: profile.nip, icon: Hash },
    { label: "Jenis Kelamin", value: profile.jenis_kelamin, icon: User },
    {
      label: "Jabatan Akademik",
      value: profile.jabatan_akademik,
      icon: Award,
    },
    {
      label: "Pendidikan Tertinggi",
      value: profile.pendidikan_tertinggi,
      icon: GraduationCap,
    },
    {
      label: "Ikatan Kerja",
      value: profile.status_ikatan_kerja,
      icon: Briefcase,
    },
  ];

  // Calculate stats
  const totalPenelitian = penelitian?.length ?? 0;
  const totalPengabdian = pengabdian?.length ?? 0;
  const totalKarya = karya?.length ?? 0;
  const totalTeaching = teaching?.length ?? 0;

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-up pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Avatar Placeholder */}
        <div className="shrink-0">
          <div className="h-24 w-24 md:h-32 md:w-32 rounded-full border-2 border-white shadow-lg bg-linear-to-br from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden relative rings-2 ring-primary/10">
            <User className="h-12 w-12 md:h-16 md:w-16 text-primary/40" />
          </div>
        </div>

        {/* Title & Info */}
        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap gap-2 mb-1">
            <Badge className={statusColor}>{status}</Badge>
            {profile.jabatan_akademik && profile.jabatan_akademik !== "-" && (
              <Badge
                variant="outline"
                className="bg-background/50 backdrop-blur-sm"
              >
                {profile.jabatan_akademik}
              </Badge>
            )}
            {profile.pendidikan_tertinggi && (
              <Badge
                variant="secondary"
                className="bg-amber-500/10 text-amber-700 border-amber-200"
              >
                {profile.pendidikan_tertinggi}
              </Badge>
            )}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {profile.nama_dosen}
          </h1>

          <div className="flex flex-col gap-1 text-muted-foreground">
            {profile.nama_prodi && (
              <Link
                href={`/search?q=${profile.nama_prodi}&type=prodi`}
                className="text-lg hover:text-primary transition-colors flex items-center gap-2 w-fit"
              >
                <BookOpen className="h-4 w-4" />
                <span>{profile.nama_prodi}</span>
              </Link>
            )}
            {profile.nama_pt && (
              <Link
                // Need to find PT ID ideally, but search is fallback
                href={`/search?q=${profile.nama_pt}&type=pt`}
                className="text-sm opacity-80 hover:text-primary transition-colors flex items-center gap-2 w-fit"
              >
                <Building2 className="h-3.5 w-3.5" />
                <span>{profile.nama_pt}</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Quick Info Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8">
            {infoItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/5 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p
                    className="text-sm font-semibold truncate"
                    title={item.value || "-"}
                  >
                    {item.value || "—"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Penelitian"
          value={totalPenelitian}
          icon={<FlaskConical className="h-5 w-5" />}
          delay={1}
        />
        <StatCard
          label="Pengabdian"
          value={totalPengabdian}
          icon={<Heart className="h-5 w-5" />}
          delay={2}
        />
        <StatCard
          label="Karya Ilmiah"
          value={totalKarya}
          icon={<FileText className="h-5 w-5" />}
          delay={3}
        />
        <StatCard
          label="Riwayat Mengajar"
          value={`${totalTeaching} Kelas`}
          icon={<History className="h-5 w-5" />}
          delay={4}
        />
      </div>

      {/* Tabs Content */}
      <Tabs defaultValue="mengajar" className="space-y-6">
        <TabsList className="bg-muted/50 p-1 rounded-xl w-full justify-start overflow-x-auto">
          <TabsTrigger value="mengajar" className="rounded-lg gap-2">
            <History className="h-4 w-4" />
            Mengajar
            {(teaching?.length ?? 0) > 0 && (
              <Badge
                variant="secondary"
                className="ml-1.5 h-5 px-1.5 text-[10px]"
              >
                {teaching.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="penelitian" className="rounded-lg gap-2">
            <FlaskConical className="h-4 w-4" />
            Penelitian
            {(penelitian?.length ?? 0) > 0 && (
              <Badge
                variant="secondary"
                className="ml-1.5 h-5 px-1.5 text-[10px]"
              >
                {penelitian.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="pengabdian" className="rounded-lg gap-2">
            <Heart className="h-4 w-4" />
            Pengabdian
            {(pengabdian?.length ?? 0) > 0 && (
              <Badge
                variant="secondary"
                className="ml-1.5 h-5 px-1.5 text-[10px]"
              >
                {pengabdian.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="karya" className="rounded-lg gap-2">
            <FileText className="h-4 w-4" />
            Karya
            {(karya?.length ?? 0) > 0 && (
              <Badge
                variant="secondary"
                className="ml-1.5 h-5 px-1.5 text-[10px]"
              >
                {karya.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="paten" className="rounded-lg gap-2">
            <Shield className="h-4 w-4" />
            Paten
            {(paten?.length ?? 0) > 0 && (
              <Badge
                variant="secondary"
                className="ml-1.5 h-5 px-1.5 text-[10px]"
              >
                {paten.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="pendidikan" className="rounded-lg gap-2">
            <GraduationCap className="h-4 w-4" />
            Pendidikan
            {(study?.length ?? 0) > 0 && (
              <Badge
                variant="secondary"
                className="ml-1.5 h-5 px-1.5 text-[10px]"
              >
                {study.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="bimbingan" className="rounded-lg gap-2">
            <UserCheck className="h-4 w-4" />
            Bimbingan
            {(bimbingan?.length ?? 0) > 0 && (
              <Badge
                variant="secondary"
                className="ml-1.5 h-5 px-1.5 text-[10px]"
              >
                {bimbingan.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="pengujian" className="rounded-lg gap-2">
            <FileCheck className="h-4 w-4" />
            Pengujian
            {(pengujian?.length ?? 0) > 0 && (
              <Badge
                variant="secondary"
                className="ml-1.5 h-5 px-1.5 text-[10px]"
              >
                {pengujian.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="penelitian" className="animate-fade-in">
          <PortfolioTable
            data={penelitian}
            columns={["judul_kegiatan", "tahun_kegiatan", "sumber_dana"]}
            headers={["Judul Penelitian", "Tahun", "Sumber Dana"]}
            emptyIcon={<FlaskConical className="h-12 w-12" />}
            emptyText="Belum ada data penelitian"
          />
        </TabsContent>

        <TabsContent value="pengabdian" className="animate-fade-in">
          <PortfolioTable
            data={pengabdian}
            columns={["judul_kegiatan", "tahun_kegiatan", "sumber_dana"]}
            headers={["Judul Pengabdian", "Tahun", "Sumber Dana"]}
            emptyIcon={<Heart className="h-12 w-12" />}
            emptyText="Belum ada data pengabdian"
          />
        </TabsContent>

        <TabsContent value="karya" className="animate-fade-in">
          <PortfolioTable
            data={karya}
            columns={["judul_kegiatan", "tahun_kegiatan", "jenis_kegiatan"]}
            headers={["Judul Karya", "Tahun", "Jenis"]}
            emptyIcon={<FileText className="h-12 w-12" />}
            emptyText="Belum ada data karya ilmiah"
          />
        </TabsContent>

        <TabsContent value="paten" className="animate-fade-in">
          <PortfolioTable
            data={paten}
            columns={["judul_kegiatan", "tahun_kegiatan", "jenis_kegiatan"]}
            headers={["Judul Paten", "Tahun", "Jenis"]}
            emptyIcon={<Shield className="h-12 w-12" />}
            emptyText="Belum ada data paten"
          />
        </TabsContent>

        <TabsContent value="mengajar" className="animate-fade-in">
          <PortfolioTable
            data={teaching}
            columns={["nama_matkul", "nama_kelas", "nama_semester", "nama_pt"]}
            headers={["Mata Kuliah", "Kelas", "Semester", "Perguruan Tinggi"]}
            emptyIcon={<History className="h-12 w-12" />}
            emptyText="Belum ada riwayat mengajar"
          />
        </TabsContent>

        <TabsContent value="pendidikan" className="animate-fade-in">
          <PortfolioTable
            data={study}
            columns={[
              "nama_pt",
              "nama_prodi",
              "jenjang",
              "tahun_lulus",
              "gelar_akademik",
            ]}
            headers={[
              "Perguruan Tinggi",
              "Program Studi",
              "Jenjang",
              "Tahun Lulus",
              "Gelar",
            ]}
            emptyIcon={<GraduationCap className="h-12 w-12" />}
            emptyText="Belum ada riwayat pendidikan"
          />
        </TabsContent>

        <TabsContent value="bimbingan" className="animate-fade-in">
          <PortfolioTable
            data={bimbingan}
            columns={[
              "judul",
              "nm_mhs",
              "jenis_bimbingan",
              "program_studi",
              "th_akad",
            ]}
            headers={[
              "Judul Bimbingan",
              "Mahasiswa",
              "Jenis",
              "Prodi",
              "Tahun",
            ]}
            emptyIcon={<UserCheck className="h-12 w-12" />}
            emptyText="Belum ada riwayat pembimbingan mahasiswa"
          />
        </TabsContent>

        <TabsContent value="pengujian" className="animate-fade-in">
          <PortfolioTable
            data={pengujian}
            columns={[
              "nm_mhs",
              "jenis_pengujian",
              "peran",
              "program_studi",
              "th_akad",
            ]}
            headers={["Mahasiswa", "Jenis", "Peran", "Prodi", "Tahun"]}
            emptyIcon={<FileCheck className="h-12 w-12" />}
            emptyText="Belum ada riwayat pengujian mahasiswa"
          />
        </TabsContent>
      </Tabs>

      <div className="text-center pt-8">
        <Link
          href="/"
          className="text-sm text-primary hover:underline font-medium inline-flex items-center gap-1"
        >
          ← Kembali ke pencarian
        </Link>
      </div>
    </div>
  );
}

function PortfolioTable({
  data,
  columns,
  headers,
  emptyIcon,
  emptyText,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any[];
  columns: string[];
  headers: string[];
  emptyIcon: React.ReactNode;
  emptyText: string;
}) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-xl bg-muted/10">
        <div className="opacity-20 mx-auto mb-3 w-fit">{emptyIcon}</div>
        <p className="text-sm font-medium">{emptyText}</p>
      </div>
    );
  }

  const sortedData = [...data].sort((a, b) => {
    // Try to find a year field
    const yearA =
      a.tahun_kegiatan ?? a.tahun_lulus ?? a.th_akad ?? a.nama_semester ?? 0;
    const yearB =
      b.tahun_kegiatan ?? b.tahun_lulus ?? b.th_akad ?? b.nama_semester ?? 0;

    // Handle string years like "2023/2024 Genap"
    const valA =
      typeof yearA === "string" ? parseInt(yearA.substring(0, 4)) : yearA;
    const valB =
      typeof yearB === "string" ? parseInt(yearB.substring(0, 4)) : yearB;

    if (valA < valB) return 1;
    if (valA > valB) return -1;
    return 0;
  });

  return (
    <Card>
      <div className="overflow-x-auto rounded-lg">
        <Table>
          <TableHeader className="bg-muted/40">
            <TableRow>
              <TableHead className="w-12 text-center">#</TableHead>
              {headers.map((h) => (
                <TableHead key={h} className="whitespace-nowrap font-semibold">
                  {h}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedData.map((item, idx) => (
              <TableRow key={item.id || idx} className="hover:bg-muted/10">
                <TableCell className="text-center text-muted-foreground text-xs font-mono">
                  {idx + 1}
                </TableCell>
                {columns.map((col) => (
                  <TableCell key={col} className="min-w-[120px]">
                    {col === "tahun_lulus" || col === "tahun_kegiatan" ? (
                      <Badge variant="outline" className="font-mono text-xs">
                        {item[col] || "-"}
                      </Badge>
                    ) : (
                      <span
                        className={`${col.includes("judul") || col.includes("nama") ? "font-medium" : "text-muted-foreground"}`}
                      >
                        {String(item[col] ?? "—")}
                      </span>
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
