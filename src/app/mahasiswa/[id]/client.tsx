"use client";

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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  User,
  Building2,
  BookOpen,
  Calendar,
  Hash,
  GraduationCap,
  ScrollText,
  Activity,
} from "lucide-react";
import Link from "next/link";
import type { MahasiswaDetail } from "@/types/pddikti";

interface Props {
  data: MahasiswaDetail;
}

export default function MahasiswaDetailClient({ data }: Props) {
  const statusColor = data.status_saat_ini?.includes("Lulus")
    ? "bg-green-500/10 text-green-700 dark:text-green-400"
    : data.status_saat_ini === "Aktif"
      ? "bg-primary/10 text-primary"
      : "bg-amber-500/10 text-amber-600";

  const infoItems = [
    { label: "NIM", value: data.nim, icon: Hash },
    { label: "Jenis Kelamin", value: data.jenis_kelamin, icon: User },
    { label: "Tanggal Masuk", value: data.tanggal_masuk, icon: Calendar },
    { label: "Jalur Masuk", value: data.jenis_daftar, icon: ScrollText },
    { label: "Jenjang", value: data.jenjang, icon: GraduationCap },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-up">
      {/* Header */}
      <Card className="relative overflow-hidden border-t-4 border-t-primary">
        <CardHeader className="pb-4">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                <Building2 className="h-3.5 w-3.5" />
                <span>{data.nama_pt}</span>
                <span className="text-border">•</span>
                <span>{data.kode_pt}</span>
              </div>
              <CardTitle className="text-2xl md:text-3xl font-bold">
                {data.nama}
              </CardTitle>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1.5 text-sm font-medium bg-muted px-2.5 py-1 rounded-md">
                  <BookOpen className="h-3.5 w-3.5 text-muted-foreground" />
                  {data.prodi}
                </div>
              </div>
            </div>
            <Badge
              className={`self-start md:self-center px-3 py-1 text-sm ${statusColor}`}
            >
              {data.status_saat_ini}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="biodata" className="animate-fade-up stagger-1">
        <div className="overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
          <TabsList className="inline-flex w-max min-w-full justify-start h-auto p-1 gap-1 bg-muted/80 backdrop-blur">
            <TabsTrigger value="biodata" className="gap-2">
              <User className="h-4 w-4" />
              Biodata
            </TabsTrigger>
            <TabsTrigger value="riwayat_status" className="gap-2">
              <Activity className="h-4 w-4" />
              Riwayat Status Kuliah
            </TabsTrigger>
            <TabsTrigger value="riwayat_studi" className="gap-2">
              <BookOpen className="h-4 w-4" />
              Riwayat Studi
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Biodata Tab */}
        <TabsContent value="biodata" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informasi Umum</CardTitle>
            </CardHeader>
            <Separator />
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {infoItems.map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/5 text-primary">
                      <item.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        {item.value || "—"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Riwayat Status Tab - Placeholder */}
        <TabsContent value="riwayat_status">
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <Activity className="h-12 w-12 mx-auto mb-4 opacity-20" />
              <h3 className="text-lg font-medium text-foreground mb-1">
                Data Belum Tersedia
              </h3>
              <p>
                Riwayat status kuliah mahasiswa ini belum dapat ditampilkan.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Riwayat Studi Tab - Placeholder */}
        <TabsContent value="riwayat_studi">
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-20" />
              <h3 className="text-lg font-medium text-foreground mb-1">
                Data Belum Tersedia
              </h3>
              <p>
                Riwayat studi (KRS/Nilai) mahasiswa ini belum dapat ditampilkan.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="text-center pt-4">
        <Link href="/" className="text-sm text-primary hover:underline">
          ← Kembali ke pencarian
        </Link>
      </div>
    </div>
  );
}
