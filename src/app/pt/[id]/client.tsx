"use client";

import { useState } from "react";
import type {
  PTDetail,
  PTCostRange,
  PTProdiStat,
  PTMahasiswaSummary,
  PTWaktuStudi,
} from "@/types/pddikti";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { StatCard } from "@/components/ui/stat-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  Calendar,
  Users,
  GraduationCap,
  BookOpen,
  Scale,
  Briefcase,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface PTDetailClientProps {
  detail: PTDetail;
  costRange: PTCostRange | null;
  prodiStats: PTProdiStat[];
  mahasiswaSummary: PTMahasiswaSummary | null;
  waktuStudi: PTWaktuStudi[];
  rasio: string; // Keep this disjoint as it might come from a separate source
  ptId: string;
}

function formatDate(raw: string): string {
  if (!raw) return "—";
  try {
    return new Date(raw).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return raw;
  }
}

function formatCurrency(value?: string) {
  if (!value || value.trim() === "" || value.includes("- 0"))
    return "Tidak ada data";
  return value;
}

export function PTDetailClient({
  detail,
  costRange,
  prodiStats,
  mahasiswaSummary,
  waktuStudi,
  rasio,
}: PTDetailClientProps) {
  // Calculate aggregate stats from prodi stats if summary is missing
  const totalDosen = prodiStats.reduce(
    (acc, curr) => acc + curr.jumlah_dosen,
    0,
  );
  const totalMhs = prodiStats.reduce(
    (acc, curr) => acc + curr.jumlah_mahasiswa,
    0,
  );
  const totalProdi = prodiStats.length;

  const contactItems = [
    {
      label: "Alamat",
      value: [
        detail.alamat?.trim(),
        detail.kecamatan_pt,
        detail.kab_kota_pt,
        detail.provinsi_pt,
        detail.kode_pos,
      ]
        .filter(Boolean)
        .join(", "),
      icon: MapPin,
    },
    { label: "Telepon", value: detail.no_tel, icon: Phone },
    {
      label: "Email",
      value: detail.email,
      icon: Mail,
      isLink: true,
      mailto: true,
    },
    { label: "Website", value: detail.website, icon: Globe, isLink: true },
    {
      label: "Tanggal Berdiri",
      value: formatDate(detail.tgl_berdiri_pt),
      icon: Calendar,
    },
    { label: "Kelompok", value: detail.kelompok, icon: Building2 },
  ];

  const uniqueJenjang = Array.from(
    new Set(prodiStats.map((p) => p.jenjang_prodi)),
  ).sort();

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-up pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Logo */}
        <div className="shrink-0">
          <div className="h-24 w-24 md:h-32 md:w-32 rounded-xl border bg-white p-2 shadow-sm flex items-center justify-center overflow-hidden relative">
            <Image
              src={`/api/image/pt/${detail.id_sp}`}
              alt={`${detail.nama_pt} Logo`}
              fill
              className="object-contain p-2"
              unoptimized
            />
          </div>
        </div>

        {/* Title & Info */}
        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap gap-2 mb-1">
            <Badge
              className={
                detail.status_pt === "Aktif"
                  ? "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 border-emerald-200"
                  : "bg-muted text-muted-foreground"
              }
            >
              {detail.status_pt}
            </Badge>
            {detail.akreditasi_pt && (
              <Badge
                variant="secondary"
                className="bg-amber-500/10 text-amber-700 border-amber-200"
              >
                Akreditasi {detail.akreditasi_pt}
              </Badge>
            )}
            <Badge variant="outline">{detail.kelompok}</Badge>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {detail.nama_pt}
          </h1>
          {detail.nm_singkat && (
            <p className="text-lg text-muted-foreground">{detail.nm_singkat}</p>
          )}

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
                Website Resmi
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            <div className="flex items-center gap-1.5 opacity-60">
              <BookOpen className="h-3.5 w-3.5" />
              Kode PT: {detail.kode_pt?.trim()}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Dosen Tetap"
          value={totalDosen}
          icon={<Users className="h-5 w-5" />}
          delay={1}
        />
        <StatCard
          label="Mahasiswa Aktif"
          value={totalMhs}
          icon={<GraduationCap className="h-5 w-5" />}
          delay={2}
        />
        <StatCard
          label="Program Studi"
          value={totalProdi}
          icon={<BookOpen className="h-5 w-5" />}
          delay={3}
        />
        <StatCard
          label="Rasio Dosen:Mhs"
          value={rasio}
          icon={<Scale className="h-5 w-5" />}
          delay={4}
        />
      </div>

      {/* Tabs Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-muted/50 p-1 rounded-xl w-full justify-start overflow-x-auto">
          <TabsTrigger value="overview" className="rounded-lg gap-2">
            <Building2 className="h-4 w-4" />
            Ringkasan
          </TabsTrigger>
          <TabsTrigger value="prodi" className="rounded-lg gap-2">
            <BookOpen className="h-4 w-4" />
            Program Studi
            <Badge
              variant="secondary"
              className="ml-1.5 h-5 px-1.5 text-[10px]"
            >
              {totalProdi}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="stats" className="rounded-lg gap-2">
            <Scale className="h-4 w-4" />
            Statistik
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Column */}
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

              {/* Mahasiswa Summary */}
              {mahasiswaSummary && (
                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
                        Rata-rata Mahasiswa Baru
                      </p>
                      <p className="text-2xl font-bold">
                        {mahasiswaSummary.mean_jumlah_baru.toLocaleString(
                          "id-ID",
                        )}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        Per Tahun
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
                        Rata-rata Lulusan
                      </p>
                      <p className="text-2xl font-bold">
                        {mahasiswaSummary.mean_jumlah_lulus.toLocaleString(
                          "id-ID",
                        )}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        Per Tahun
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Waktu Studi */}
              {waktuStudi.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">
                      Rata-rata Masa Studi
                    </CardTitle>
                    <CardDescription>
                      Berdasarkan jenjang pendidikan (dalam tahun)
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {waktuStudi.map((ws, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{ws.jenjang}</Badge>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-24 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary"
                                style={{
                                  width: `${Math.min((ws.mean_masa_studi / 5) * 100, 100)}%`,
                                }}
                              />
                            </div>
                            <span className="text-sm font-medium w-12 text-right">
                              {ws.mean_masa_studi} Th
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right Column: Contact */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Informasi Kontak</CardTitle>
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
                            <p className="text-sm font-medium break-all text-foreground/90">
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

        <TabsContent value="prodi" className="animate-fade-in">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Daftar Program Studi</CardTitle>
                <CardDescription>
                  Semua program studi yang tersedia
                </CardDescription>
              </div>
              {/* Filter capabilities could be added here */}
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-hidden">
                <div className="max-h-[600px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/50 sticky top-0 z-10">
                      <tr className="border-b">
                        <th className="px-4 py-3 text-left font-medium">
                          Kode
                        </th>
                        <th className="px-4 py-3 text-left font-medium">
                          Nama Program Studi
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Jenjang
                        </th>
                        <th className="px-4 py-3 text-center font-medium">
                          Akreditasi
                        </th>
                        <th className="px-4 py-3 text-right font-medium">
                          Dosen
                        </th>
                        <th className="px-4 py-3 text-right font-medium">
                          Mahasiswa
                        </th>
                        <th className="px-4 py-3 text-right font-medium">
                          Rasio
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {prodiStats.map((prodi) => (
                        <tr
                          key={prodi.id_sms}
                          className="border-b last:border-0 hover:bg-muted/20"
                        >
                          <td className="px-4 py-3 text-muted-foreground font-mono text-xs">
                            {prodi.kode_prodi}
                          </td>
                          <td className="px-4 py-3 font-medium">
                            <Link
                              href={`/prodi/${prodi.id_sms}`}
                              className="hover:text-primary hover:underline"
                            >
                              {prodi.nama_prodi}
                            </Link>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <Badge
                              variant="outline"
                              className="text-[10px] sm:text-xs"
                            >
                              {prodi.jenjang_prodi}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <Badge
                              variant="secondary"
                              className="text-[10px] sm:text-xs"
                            >
                              {prodi.akreditasi}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-right">
                            {prodi.jumlah_dosen}
                          </td>
                          <td className="px-4 py-3 text-right">
                            {prodi.jumlah_mahasiswa}
                          </td>
                          <td className="px-4 py-3 text-right text-muted-foreground text-xs">
                            {prodi.rasio}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stats" className="animate-fade-in">
          {/* Placeholder for future detailed stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Distribusi Jenjang</CardTitle>
                <CardDescription>
                  Jumlah program studi per jenjang pendidikan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {uniqueJenjang.map((jenjang) => {
                    const count = prodiStats.filter(
                      (p) => p.jenjang_prodi === jenjang,
                    ).length;
                    const total = prodiStats.length;
                    const percentage = Math.round((count / total) * 100);

                    return (
                      <div key={jenjang} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{jenjang}</span>
                          <span className="text-muted-foreground">
                            {count} Prodi ({percentage}%)
                          </span>
                        </div>
                        <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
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
