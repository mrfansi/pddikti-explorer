"use client";

import type { PTDetail } from "@/types/pddikti";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { StatCard } from "@/components/ui/stat-card";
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
} from "lucide-react";
import Link from "next/link";

interface PTDetailClientProps {
  detail: PTDetail;
  jumlahDosen: number;
  jumlahMahasiswa: number;
  jumlahProdi: number;
  rasio: string;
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

export function PTDetailClient({
  detail,
  jumlahDosen,
  jumlahMahasiswa,
  jumlahProdi,
  rasio,
}: PTDetailClientProps) {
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
    { label: "Email", value: detail.email, icon: Mail },
    { label: "Website", value: detail.website, icon: Globe },
    {
      label: "Tanggal Berdiri",
      value: formatDate(detail.tgl_berdiri_pt),
      icon: Calendar,
    },
    { label: "Kelompok", value: detail.kelompok, icon: Building2 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-up">
      {/* Header */}
      <Card className="relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent" />
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-2xl">{detail.nama_pt}</CardTitle>
              </div>
              {detail.nm_singkat && (
                <p className="text-sm text-muted-foreground mt-1">
                  {detail.nm_singkat} • Kode: {detail.kode_pt?.trim()}
                </p>
              )}
            </div>
            <div className="flex flex-col items-end gap-1">
              {detail.akreditasi_pt && (
                <Badge className="bg-amber/10 text-amber border-amber/20">
                  Akreditasi {detail.akreditasi_pt}
                </Badge>
              )}
              {detail.status_pt && (
                <Badge variant="outline" className="text-xs">
                  {detail.status_pt}
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          label="Dosen"
          value={jumlahDosen}
          icon={<Users className="h-5 w-5" />}
          delay={1}
        />
        <StatCard
          label="Mahasiswa"
          value={jumlahMahasiswa}
          icon={<GraduationCap className="h-5 w-5" />}
          delay={2}
        />
        <StatCard
          label="Program Studi"
          value={jumlahProdi}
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

      {/* Contact info */}
      <Card className="animate-fade-up stagger-3">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Informasi Kontak</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent className="pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactItems.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted mt-0.5">
                  <item.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  {item.label === "Website" && item.value ? (
                    <a
                      href={
                        item.value.startsWith("http")
                          ? item.value
                          : `https://${item.value}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-primary hover:underline break-all"
                    >
                      {item.value}
                    </a>
                  ) : item.label === "Email" && item.value ? (
                    <a
                      href={`mailto:${item.value}`}
                      className="text-sm font-medium text-primary hover:underline break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium break-words">
                      {item.value || "—"}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="text-center">
        <Link href="/" className="text-sm text-primary hover:underline">
          ← Kembali ke pencarian
        </Link>
      </div>
    </div>
  );
}
