"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense, useCallback } from "react";
import Link from "next/link";
import { SearchBar } from "@/components/search/search-bar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Building2,
  Users,
  GraduationCap,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import type { SearchType } from "@/types/pddikti";

interface ResultItem {
  id: string;
  nama: string;
  [key: string]: string | number | undefined;
}

function SearchResultsInner() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const type = (searchParams.get("type") as SearchType) ?? "all";

  const [results, setResults] = useState<Record<string, ResultItem[]>>({});
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(type === "all" ? "pt" : type);

  const fetchResults = useCallback(async () => {
    if (!q || q.length < 2) return;
    setLoading(true);

    try {
      if (type === "all") {
        const [pt, prodi, dosen, mhs] = await Promise.all([
          fetch(`/api/pencarian/pt/${encodeURIComponent(q)}`)
            .then((r) => r.json())
            .catch(() => []),
          fetch(`/api/pencarian/prodi/${encodeURIComponent(q)}`)
            .then((r) => r.json())
            .catch(() => []),
          fetch(`/api/pencarian/dosen/${encodeURIComponent(q)}`)
            .then((r) => r.json())
            .catch(() => []),
          fetch(`/api/pencarian/mhs/${encodeURIComponent(q)}`)
            .then((r) => r.json())
            .catch(() => []),
        ]);
        setResults({ pt, prodi, dosen, mhs });
      } else {
        const data = await fetch(
          `/api/pencarian/${type}/${encodeURIComponent(q)}`,
        )
          .then((r) => r.json())
          .catch(() => []);
        setResults({ [type]: Array.isArray(data) ? data : [] });
        setActiveTab(type);
      }
    } finally {
      setLoading(false);
    }
  }, [q, type]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  const tabs =
    type === "all"
      ? [
          { key: "pt", label: "Perguruan Tinggi", icon: Building2 },
          { key: "prodi", label: "Program Studi", icon: BookOpen },
          { key: "dosen", label: "Dosen", icon: Users },
          { key: "mhs", label: "Mahasiswa", icon: GraduationCap },
        ]
      : [
          {
            key: type,
            label:
              type === "pt"
                ? "Perguruan Tinggi"
                : type === "prodi"
                  ? "Program Studi"
                  : type === "dosen"
                    ? "Dosen"
                    : "Mahasiswa",
            icon:
              type === "pt"
                ? Building2
                : type === "prodi"
                  ? BookOpen
                  : type === "dosen"
                    ? Users
                    : GraduationCap,
          },
        ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight animate-fade-up">
          Hasil Pencarian
        </h1>
        {q && (
          <p className="text-muted-foreground mt-1 animate-fade-up stagger-1">
            Menampilkan hasil untuk &ldquo;
            <span className="text-foreground font-medium">{q}</span>&rdquo;
          </p>
        )}
      </div>

      <SearchBar className="animate-fade-up stagger-2" />

      {loading ? (
        <div className="space-y-3 mt-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      ) : (
        <Tabs
          value={activeTab}
          onValueChange={(val) =>
            setActiveTab(val as "mhs" | "pt" | "dosen" | "prodi")
          }
          className="animate-fade-up stagger-3"
        >
          <TabsList className="mb-4">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.key} value={tab.key} className="gap-1.5">
                <tab.icon className="h-3.5 w-3.5" />
                {tab.label}
                {results[tab.key] && (
                  <Badge
                    variant="secondary"
                    className="ml-1 text-xs h-5 px-1.5"
                  >
                    {results[tab.key].length}
                  </Badge>
                )}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.key} value={tab.key}>
              {!results[tab.key] || results[tab.key].length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <tab.icon className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>Tidak ada hasil ditemukan</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {results[tab.key].map((item: ResultItem) => (
                    <ResultCard key={item.id} item={item} type={tab.key} />
                  ))}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  );
}

function ResultCard({ item, type }: { item: ResultItem; type: string }) {
  const href =
    type === "pt"
      ? `/pt/${item.id}`
      : type === "prodi"
        ? `/prodi/${item.id}`
        : type === "dosen"
          ? `/dosen/${item.id}`
          : `/mahasiswa/${item.id}`;

  const Icon =
    type === "pt"
      ? Building2
      : type === "prodi"
        ? BookOpen
        : type === "dosen"
          ? Users
          : GraduationCap;

  return (
    <Link href={href}>
      <Card className="group transition-all duration-200 hover:border-primary/30 hover:shadow-sm">
        <CardContent className="flex items-center gap-4 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/8 text-primary">
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-medium truncate">{item.nama}</p>
            <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
              {item.nama_singkat && <span>{item.nama_singkat as string}</span>}
              {item.kode && <span>• {item.kode as string}</span>}
              {item.nidn && <span>NIDN: {item.nidn as string}</span>}
              {item.nim && <span>NIM: {item.nim as string}</span>}
              {item.nama_pt && <span>• {item.nama_pt as string}</span>}
              {item.nama_prodi && <span>• {item.nama_prodi as string}</span>}
              {item.jenjang && (
                <Badge variant="outline" className="text-xs h-5">
                  {item.jenjang as string}
                </Badge>
              )}
              {item.akreditasi && (
                <Badge variant="secondary" className="text-xs h-5">
                  {item.akreditasi as string}
                </Badge>
              )}
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5" />
        </CardContent>
      </Card>
    </Link>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      }
    >
      <SearchResultsInner />
    </Suspense>
  );
}
