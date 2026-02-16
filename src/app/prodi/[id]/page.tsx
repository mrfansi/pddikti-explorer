import { pddiktiFetch } from "@/lib/pddikti-client";
import type {
  ProdiDetail,
  ProdiDesc,
  ProdiCostRange,
  ProdiHomebaseDosen,
  ProdiStudentLecturerStat,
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
import { StatCard } from "@/components/ui/stat-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BookOpen,
  Building2,
  Award,
  Calendar,
  Users,
  GraduationCap,
  Scale,
  MapPin,
  Globe,
  Mail,
  Phone,
  Briefcase,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const data = await pddiktiFetch<ProdiDetail>(`/prodi/detail/${id}`);
    return { title: `${data.nama_prodi} - ${data.nama_pt} — PDDikti Explorer` };
  } catch {
    return { title: "Program Studi — PDDikti Explorer" };
  }
}

function getSemesterCode(semString: string): string {
  if (!semString) return "20242";
  const parts = semString.split(" ");
  const year = parts[0].split("/")[0];
  const type = parts[1] === "Genap" ? "2" : "1";
  return `${year}${type}`;
}

function formatCurrency(value: string) {
  if (!value || value === " - " || value.trim() === "") return "Tidak ada data";
  return value;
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
        <Link
          href="/"
          className="mt-6 inline-block text-primary hover:underline"
        >
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  // Fetch initial data
  const [desc, statsArray, costRange] = await Promise.all([
    pddiktiFetch<ProdiDesc>(`/prodi/desc/${id}`).catch(() => null),
    pddiktiFetch<ProdiStudentLecturerStat[]>(
      `/prodi/num-students-lecturers/${id}`,
    ).catch(() => []),
    pddiktiFetch<ProdiCostRange>(`/prodi/cost-range/${id}`).catch(() => null),
  ]);

  // Determine latest semester from stats
  const latestStat = statsArray.length > 0 ? statsArray[0] : null;
  const latestSemesterCode = latestStat
    ? getSemesterCode(latestStat.semester)
    : "20242";

  // Fetch Lecturers for the latest semester
  const dosenHomebase = await pddiktiFetch<ProdiHomebaseDosen[]>(
    `/dosen/homebase/${id}?semester=${latestSemesterCode}`,
  ).catch(() => []);

  // Calculate generic stats
  // Use the latest stat or fallback
  const numDosen = latestStat ? latestStat.jumlah_dosen : 0;
  const numMhs = latestStat ? latestStat.jumlah_mahasiswa : 0;
  // Calculate ratio manually if API fails or to be consistent
  const ratio = numDosen > 0 ? `1 : ${(numMhs / numDosen).toFixed(1)}` : "—";

  const infoItems = [
    { label: "Kode Prodi", value: detail.kode_prodi, icon: BookOpen },
    { label: "Jenjang", value: detail.jenj_didik, icon: Award },
    {
      label: "Tanggal Berdiri",
      value: detail.tgl_berdiri
        ? new Date(detail.tgl_berdiri).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "-",
      icon: Calendar,
    },
    { label: "Status", value: detail.status, icon: Calendar },
    { label: "Nama PT", value: detail.nama_pt, icon: Building2 },
    { label: "Kelompok Bidang", value: detail.kel_bidang, icon: Briefcase },
  ];

  const contactItems = [
    { label: "Website", value: detail.website, icon: Globe, isLink: true },
    {
      label: "Email",
      value: detail.email,
      icon: Mail,
      isLink: true,
      mailto: true,
    },
    { label: "Telepon", value: detail.no_tel, icon: Phone },
    {
      label: "Alamat",
      value: `${detail.alamat || ""}, ${detail.kab_kota || ""}, ${detail.provinsi || ""}`,
      icon: MapPin,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-up pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Logo */}
        <div className="shrink-0">
          <div className="h-24 w-24 md:h-32 md:w-32 rounded-xl border bg-white p-2 shadow-sm flex items-center justify-center overflow-hidden relative">
            <Image
              src={`https://api-pddikti.kemdiktisaintek.go.id/pt/logo/${detail.id_sp}`}
              alt={`${detail.nama_pt} Logo`}
              fill
              className="object-contain p-2"
              unoptimized
            />
          </div>
        </div>

        {/* Title & Badges */}
        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap gap-2 mb-1">
            <Badge
              variant="outline"
              className="text-xs bg-background/50 backdrop-blur-sm"
            >
              {detail.jenj_didik}
            </Badge>
            <Badge
              className={
                detail.status === "Aktif"
                  ? "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 border-emerald-200"
                  : "bg-muted text-muted-foreground"
              }
            >
              {detail.status}
            </Badge>
            <Badge
              variant="secondary"
              className="bg-amber-500/10 text-amber-700 border-amber-200"
            >
              Akreditasi {detail.akreditasi}
            </Badge>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {detail.nama_prodi}
          </h1>
          <Link
            href={`/pt/${detail.id_sp}`}
            className="text-lg text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
          >
            <Building2 className="h-4 w-4" />
            <span className="group-hover:underline">{detail.nama_pt}</span>
          </Link>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground mt-3">
            {detail.website && (
              <a
                href={
                  detail.website.startsWith("http")
                    ? detail.website
                    : `https://${detail.website}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-primary transition-colors"
              >
                <Globe className="h-3.5 w-3.5" />
                Website
              </a>
            )}
            {detail.id_sms && (
              <div className="flex items-center gap-1.5 opacity-60">
                <BookOpen className="h-3.5 w-3.5" />
                Kode: {detail.kode_prodi}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Dosen Tetap (Homebase)"
          value={numDosen}
          icon={<Users className="h-5 w-5" />}
          delay={1}
          description="Semester Terakhir"
        />
        <StatCard
          label="Mahasiswa Aktif"
          value={numMhs}
          icon={<GraduationCap className="h-5 w-5" />}
          delay={2}
          description="Semester Terakhir"
        />
        <StatCard
          label="Rasio Dosen : Mahasiswa"
          value={ratio}
          icon={<Scale className="h-5 w-5" />}
          delay={3}
          description="Estimasi Rasio"
        />
      </div>

      {/* Tabs Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-muted/50 p-1 rounded-xl w-full justify-start overflow-x-auto">
          <TabsTrigger value="overview" className="rounded-lg gap-2">
            <BookOpen className="h-4 w-4" />
            Ringkasan
          </TabsTrigger>
          <TabsTrigger value="dosen" className="rounded-lg gap-2">
            <Users className="h-4 w-4" />
            Dosen Homebase
            <Badge
              variant="secondary"
              className="ml-1.5 h-5 px-1.5 text-[10px]"
            >
              {dosenHomebase.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="stats" className="rounded-lg gap-2">
            <Scale className="h-4 w-4" />
            Riwayat Rasio
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Column: Details & Contact */}
            <div className="md:col-span-2 space-y-6">
              {/* Cost Range */}
              {costRange && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-primary" />
                      Estimasi Biaya Kuliah
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-semibold tracking-tight text-primary">
                      {formatCurrency(costRange.range_biaya_kuliah)}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Per Semester (Estimasi)
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* Description */}
              {desc?.deskripsi || desc?.visi || desc?.misi ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Tentang Program Studi
                    </CardTitle>
                  </CardHeader>
                  <Separator />
                  <CardContent className="pt-6 space-y-6">
                    {desc.deskripsi && (
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                          Deskripsi Umum
                        </h3>
                        <p className="leading-relaxed text-muted-foreground/90">
                          {desc.deskripsi}
                        </p>
                      </div>
                    )}
                    {desc.visi && (
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                          Visi
                        </h3>
                        <p className="leading-relaxed italic text-muted-foreground/90">
                          &quot;{desc.visi}&quot;
                        </p>
                      </div>
                    )}
                    {desc.misi && (
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                          Misi
                        </h3>
                        <div className="leading-relaxed whitespace-pre-wrap text-muted-foreground/90 text-sm bg-muted/30 p-4 rounded-lg border">
                          {desc.misi}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card className="bg-muted/10 border-dashed">
                  <CardContent className="py-12 text-center text-muted-foreground">
                    <p>Belum ada deskripsi untuk program studi ini.</p>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right Column: Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Informasi Umum</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  {infoItems.map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-muted-foreground">
                          {item.label}
                        </p>
                        <p
                          className="text-sm font-medium truncate"
                          title={item.value || "-"}
                        >
                          {item.value || "-"}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Kontak & Lokasi</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  {contactItems.map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="h-8 w-8 rounded-lg bg-muted text-muted-foreground flex items-center justify-center shrink-0">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-muted-foreground">
                          {item.label}
                        </p>
                        {item.value && item.value.trim() !== "" ? (
                          item.isLink ? (
                            <a
                              href={
                                item.mailto
                                  ? `mailto:${item.value}`
                                  : item.value.startsWith("http")
                                    ? item.value
                                    : `https://${item.value}`
                              }
                              className="text-sm font-medium text-primary hover:underline break-all"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-sm font-medium break-words text-foreground/90">
                              {item.value}
                            </p>
                          )
                        ) : (
                          <p className="text-xs text-muted-foreground/50 italic">
                            Tidak tersedia
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Dosen Tab */}
        <TabsContent value="dosen" className="animate-fade-in">
          <Card>
            <CardHeader>
              <CardTitle>Dosen Homebase</CardTitle>
              <CardDescription>
                Daftar dosen tetap yang terdaftar di prodi ini pada semester{" "}
                {latestStat?.semester || "-"}.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {dosenHomebase.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {dosenHomebase.map((dosen) => (
                    <div
                      key={dosen.id_sdm}
                      className="flex items-start gap-4 p-4 rounded-xl border bg-card hover:bg-muted/40 transition-colors"
                    >
                      <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold text-xs">
                        {dosen.pendidikan || "?"}
                      </div>
                      <div className="min-w-0 space-y-1">
                        <p
                          className="font-medium text-sm truncate"
                          title={dosen.nama_dosen}
                        >
                          {dosen.nama_dosen}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          <Badge variant="outline" className="text-[10px] h-5">
                            {dosen.ikatan_kerja}
                          </Badge>
                          {dosen.status_aktif === "Aktif" && (
                            <Badge
                              variant="default"
                              className="text-[10px] h-5 bg-emerald-500 hover:bg-emerald-600 text-white"
                            >
                              Aktif
                            </Badge>
                          )}
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-1">
                          NIDN: {dosen.nidn || "-"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-muted-foreground">
                  <UserCheck className="h-12 w-12 mx-auto mb-3 opacity-20" />
                  <p>Tidak ada data dosen untuk semester ini.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Stats Tab (Table for now, charts later maybe) */}
        <TabsContent value="stats" className="animate-fade-in">
          <Card>
            <CardHeader>
              <CardTitle>Riwayat Rasio Dosen & Mahasiswa</CardTitle>
              <CardDescription>
                Data historis jumlah mahasiswa dan dosen per semester.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left font-medium">
                        Semester
                      </th>
                      <th className="px-4 py-3 text-right font-medium">
                        Mahasiswa
                      </th>
                      <th className="px-4 py-3 text-right font-medium">
                        Dosen
                      </th>
                      <th className="px-4 py-3 text-right font-medium">
                        Dosen Mengajar
                      </th>
                      <th className="px-4 py-3 text-right font-medium">
                        Rasio (Est)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {statsArray.map((stat, idx) => (
                      <tr
                        key={idx}
                        className="border-b last:border-0 hover:bg-muted/20"
                      >
                        <td className="px-4 py-3 font-medium">
                          {stat.semester}
                        </td>
                        <td className="px-4 py-3 text-right">
                          {stat.jumlah_mahasiswa}
                        </td>
                        <td className="px-4 py-3 text-right">
                          {stat.jumlah_dosen}
                        </td>
                        <td className="px-4 py-3 text-right">
                          {stat.jumlah_dosen_ajar}
                        </td>
                        <td className="px-4 py-3 text-right text-muted-foreground">
                          {stat.jumlah_dosen > 0
                            ? `1 : ${(stat.jumlah_mahasiswa / stat.jumlah_dosen).toFixed(1)}`
                            : "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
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
