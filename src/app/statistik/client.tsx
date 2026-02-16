"use client";

import type { StatBookItem } from "@/types/pddikti";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GraduationCap, Users, Building2, BookOpen } from "lucide-react";

interface StatistikClientProps {
  data: {
    mhsStatus: StatBookItem[];
    mhsJenjang: StatBookItem[];
    mhsGender: StatBookItem[];
    dosenKeaktifan: StatBookItem[];
    dosenJenjang: StatBookItem[];
    dosenIkatan: StatBookItem[];
    dosenGender: StatBookItem[];
    ptBentuk: StatBookItem[];
    ptAkreditasi: StatBookItem[];
    prodiBidang: StatBookItem[];
  };
}

const COLORS = [
  "#2dd4bf", // teal
  "#fbbf24", // amber
  "#4ade80", // green
  "#fb923c", // orange
  "#60a5fa", // blue
  "#f87171", // red
  "#c084fc", // purple
  "#a3e635", // lime
];

function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}jt`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}rb`;
  return num.toLocaleString("id-ID");
}

/* ── Horizontal Bar Chart (pure CSS + SVG-free) ─────────── */
function HorizontalBarChart({ data }: { data: StatBookItem[] }) {
  const maxVal = Math.max(...data.map((d) => d.jumlah), 1);

  return (
    <div className="space-y-2.5">
      {data.map((item, i) => {
        const pct = (item.jumlah / maxVal) * 100;
        const color = COLORS[i % COLORS.length];
        return (
          <div key={item.nama} className="group">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground truncate max-w-[60%]">
                {item.nama}
              </span>
              <span className="text-xs font-mono font-medium tabular-nums">
                {item.jumlah.toLocaleString("id-ID")}
              </span>
            </div>
            <div className="h-6 w-full rounded bg-muted/40 overflow-hidden">
              <div
                className="h-full rounded transition-all duration-700 ease-out"
                style={{
                  width: `${Math.max(pct, 1.5)}%`,
                  backgroundColor: color,
                  opacity: 0.85,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ── Donut Chart (pure CSS) ─────────────────────────────── */
function DonutChart({ data }: { data: StatBookItem[] }) {
  const total = data.reduce((sum, d) => sum + d.jumlah, 0);
  if (total === 0) return null;

  // Build conic-gradient stops
  let accumulated = 0;
  const stops = data.map((item, i) => {
    const start = accumulated;
    const pct = (item.jumlah / total) * 100;
    accumulated += pct;
    return {
      color: COLORS[i % COLORS.length],
      start,
      end: accumulated,
      nama: item.nama,
      jumlah: item.jumlah,
      pct,
    };
  });

  const gradient = stops
    .map((s) => `${s.color} ${s.start}% ${s.end}%`)
    .join(", ");

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div
          className="w-44 h-44 rounded-full"
          style={{
            background: `conic-gradient(${gradient})`,
          }}
        />
        {/* Center hole */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-card flex items-center justify-center">
            <span className="text-xs text-muted-foreground font-medium">
              {formatNumber(total)}
            </span>
          </div>
        </div>
      </div>
      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5">
        {stops.map((s) => (
          <div key={s.nama} className="flex items-center gap-1.5">
            <div
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: s.color }}
            />
            <span className="text-xs text-muted-foreground">
              {s.nama}{" "}
              <span className="font-medium text-foreground">
                {s.pct.toFixed(0)}%
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── StatChart wrapper ──────────────────────────────────── */
function StatChart({
  title,
  data,
  type = "bar",
}: {
  title: string;
  data: StatBookItem[];
  type?: "bar" | "pie";
}) {
  if (!data || !Array.isArray(data) || data.length === 0) {
    return (
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-48 text-muted-foreground text-sm">
            Data tidak tersedia
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {type === "pie" ? (
          <DonutChart data={data} />
        ) : (
          <HorizontalBarChart data={data} />
        )}
      </CardContent>
    </Card>
  );
}

export function StatistikClient({ data }: StatistikClientProps) {
  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Statistik Nasional
        </h1>
        <p className="text-muted-foreground mt-1">
          Data agregat pendidikan tinggi Indonesia dari PDDikti
        </p>
      </div>

      <Tabs defaultValue="mahasiswa">
        <TabsList className="mb-4">
          <TabsTrigger value="mahasiswa" className="gap-1.5">
            <GraduationCap className="h-3.5 w-3.5" /> Mahasiswa
          </TabsTrigger>
          <TabsTrigger value="dosen" className="gap-1.5">
            <Users className="h-3.5 w-3.5" /> Dosen
          </TabsTrigger>
          <TabsTrigger value="pt" className="gap-1.5">
            <Building2 className="h-3.5 w-3.5" /> Perguruan Tinggi
          </TabsTrigger>
          <TabsTrigger value="prodi" className="gap-1.5">
            <BookOpen className="h-3.5 w-3.5" /> Program Studi
          </TabsTrigger>
        </TabsList>

        <TabsContent value="mahasiswa">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <StatChart title="Sebaran Status Mahasiswa" data={data.mhsStatus} />
            <StatChart
              title="Sebaran Jenjang Pendidikan"
              data={data.mhsJenjang}
            />
            <StatChart
              title="Rasio Gender Mahasiswa"
              data={data.mhsGender}
              type="pie"
            />
          </div>
        </TabsContent>

        <TabsContent value="dosen">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <StatChart
              title="Status Keaktifan Dosen"
              data={data.dosenKeaktifan}
            />
            <StatChart
              title="Kualifikasi Pendidikan Dosen"
              data={data.dosenJenjang}
            />
            <StatChart title="Status Ikatan Kerja" data={data.dosenIkatan} />
            <StatChart
              title="Rasio Gender Dosen"
              data={data.dosenGender}
              type="pie"
            />
          </div>
        </TabsContent>

        <TabsContent value="pt">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <StatChart title="Sebaran Bentuk PT" data={data.ptBentuk} />
            <StatChart title="Tingkat Akreditasi PT" data={data.ptAkreditasi} />
          </div>
        </TabsContent>

        <TabsContent value="prodi">
          <div className="grid grid-cols-1 gap-4">
            <StatChart title="Sebaran Bidang Ilmu" data={data.prodiBidang} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
