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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
} from "lucide-react";
import Link from "next/link";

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
  penelitian,
  pengabdian,
  karya,
  paten,
  teaching,
  study,
  bimbingan,
  pengujian,
}: DosenDetailClientProps) {
  const statusColor =
    profile.status_keaktifan === "Aktif"
      ? "bg-green-500/10 text-green-700 dark:text-green-400"
      : "bg-amber/10 text-amber";

  const infoItems = [
    { label: "NIDN", value: profile.nidn, icon: Hash },
    { label: "NIP", value: profile.nip, icon: Hash },
    { label: "Jenis Kelamin", value: profile.jenis_kelamin, icon: User },
    { label: "Jabatan Akademik", value: profile.jabatan_akademik, icon: Award },
    {
      label: "Pendidikan Tertinggi",
      value: profile.pendidikan_tertinggi,
      icon: GraduationCap,
    },
    { label: "Ikatan Kerja", value: profile.status_ikatan_kerja, icon: Users },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-up">
      {/* Header */}
      <Card className="relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-primary to-accent" />
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">{profile.nama_dosen}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                NIDN: {profile.nidn}
              </p>
              <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                <Building2 className="h-3.5 w-3.5" />
                {profile.nama_pt}
                <span className="text-border">•</span>
                <BookOpen className="h-3.5 w-3.5" />
                {profile.nama_prodi}
              </div>
            </div>
            <Badge className={statusColor}>{profile.status_keaktifan}</Badge>
          </div>
        </CardHeader>
        <Separator />
        <CardContent className="pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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

      {/* Tabbed content */}
      <Tabs defaultValue="penelitian" className="animate-fade-up stagger-2">
        <div className="overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
          <TabsList className="inline-flex w-max min-w-full justify-start h-auto p-1 gap-1 bg-muted/80 backdrop-blur">
            <TabsTrigger value="penelitian" className="gap-1.5">
              <FlaskConical className="h-3.5 w-3.5" /> Penelitian
              {penelitian.length > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                  {penelitian.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="pengabdian" className="gap-1.5">
              <Heart className="h-3.5 w-3.5" /> Pengabdian
              {pengabdian.length > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                  {pengabdian.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="karya" className="gap-1.5">
              <FileText className="h-3.5 w-3.5" /> Karya
              {karya.length > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                  {karya.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="paten" className="gap-1.5">
              <Shield className="h-3.5 w-3.5" /> Paten
              {paten.length > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                  {paten.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="mengajar" className="gap-1.5">
              <History className="h-3.5 w-3.5" /> Mengajar
              {teaching.length > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                  {teaching.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="pendidikan" className="gap-1.5">
              <GraduationCap className="h-3.5 w-3.5" /> Pendidikan
              {study.length > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                  {study.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="bimbingan" className="gap-1.5">
              <UserCheck className="h-3.5 w-3.5" /> Bimbingan
              {bimbingan.length > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                  {bimbingan.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="pengujian" className="gap-1.5">
              <FileCheck className="h-3.5 w-3.5" /> Pengujian
              {pengujian.length > 0 && (
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
                  {pengujian.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="penelitian">
          <PortfolioTable
            data={penelitian}
            columns={["judul_kegiatan", "tahun_kegiatan", "sumber_dana"]}
            headers={["Judul Penelitian", "Tahun", "Sumber Dana"]}
            emptyIcon={<FlaskConical className="h-12 w-12" />}
            emptyText="Belum ada data penelitian"
          />
        </TabsContent>

        <TabsContent value="pengabdian">
          <PortfolioTable
            data={pengabdian}
            columns={["judul_kegiatan", "tahun_kegiatan", "sumber_dana"]}
            headers={["Judul Pengabdian", "Tahun", "Sumber Dana"]}
            emptyIcon={<Heart className="h-12 w-12" />}
            emptyText="Belum ada data pengabdian"
          />
        </TabsContent>

        <TabsContent value="karya">
          <PortfolioTable
            data={karya}
            columns={["judul_kegiatan", "tahun_kegiatan", "jenis_kegiatan"]}
            headers={["Judul Karya", "Tahun", "Jenis"]}
            emptyIcon={<FileText className="h-12 w-12" />}
            emptyText="Belum ada data karya ilmiah"
          />
        </TabsContent>

        <TabsContent value="paten">
          <PortfolioTable
            data={paten}
            columns={["judul_kegiatan", "tahun_kegiatan", "jenis_kegiatan"]}
            headers={["Judul Paten", "Tahun", "Jenis"]}
            emptyIcon={<Shield className="h-12 w-12" />}
            emptyText="Belum ada data paten"
          />
        </TabsContent>

        <TabsContent value="mengajar">
          <PortfolioTable
            data={teaching}
            columns={["nama_matkul", "nama_kelas", "nama_semester"]}
            headers={["Mata Kuliah", "Kelas", "Semester"]}
            emptyIcon={<History className="h-12 w-12" />}
            emptyText="Belum ada riwayat mengajar"
          />
        </TabsContent>

        <TabsContent value="pendidikan">
          <PortfolioTable
            data={study}
            columns={["nama_pt", "nama_prodi", "jenjang", "tahun_lulus"]}
            headers={[
              "Perguruan Tinggi",
              "Program Studi",
              "Jenjang",
              "Tahun Lulus",
            ]}
            emptyIcon={<GraduationCap className="h-12 w-12" />}
            emptyText="Belum ada riwayat pendidikan"
          />
        </TabsContent>

        <TabsContent value="bimbingan">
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

        <TabsContent value="pengujian">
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

      <div className="text-center">
        <Link href="/" className="text-sm text-primary hover:underline">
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
      <div className="text-center py-12 text-muted-foreground">
        <div className="opacity-30 mx-auto mb-3 w-fit">{emptyIcon}</div>
        <p>{emptyText}</p>
      </div>
    );
  }

  return (
    <Card>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">#</TableHead>
              {headers.map((h) => (
                <TableHead key={h}>{h}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item, idx) => (
              <TableRow key={item.id || idx}>
                <TableCell className="text-muted-foreground">
                  {idx + 1}
                </TableCell>
                {columns.map((col) => (
                  <TableCell key={col}>{String(item[col] ?? "—")}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
