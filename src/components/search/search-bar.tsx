"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useCallback, Suspense } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SearchType } from "@/types/pddikti";

const SEARCH_TYPES: { value: SearchType; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "pt", label: "Perguruan Tinggi" },
  { value: "prodi", label: "Program Studi" },
  { value: "dosen", label: "Dosen" },
  { value: "mhs", label: "Mahasiswa" },
];

function SearchBarInner({
  size = "default",
  className,
}: {
  size?: "default" | "lg";
  className?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [type, setType] = useState<SearchType>(
    (searchParams.get("type") as SearchType) ?? "all",
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (query.trim().length < 2) return;
      router.push(`/search?q=${encodeURIComponent(query.trim())}&type=${type}`);
    },
    [query, type, router],
  );

  const isLg = size === "lg";

  return (
    <form onSubmit={handleSubmit} className={cn("w-full", className)}>
      {/* Category pills */}
      <div className={cn("flex flex-wrap gap-1.5", isLg ? "mb-4" : "mb-2")}>
        {SEARCH_TYPES.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => setType(t.value)}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-all duration-200",
              type === t.value
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Search input */}
      <div className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <Search
            className={cn(
              "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground",
              isLg ? "h-5 w-5" : "h-4 w-4",
            )}
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              type === "pt"
                ? "Cari nama perguruan tinggi..."
                : type === "dosen"
                  ? "Cari nama dosen atau NIDN..."
                  : type === "mhs"
                    ? "Cari nama mahasiswa atau NIM..."
                    : type === "prodi"
                      ? "Cari nama program studi..."
                      : "Cari dosen, mahasiswa, PT, atau prodi..."
            }
            className={cn(
              "border-border/60 bg-card pl-10 pr-4 transition-shadow focus-visible:ring-primary/30",
              isLg ? "h-14 text-base rounded-xl" : "h-10 text-sm",
            )}
          />
        </div>
        <Button
          type="submit"
          className={cn(
            "shrink-0 transition-transform active:scale-95",
            isLg ? "h-14 px-8 rounded-xl text-base" : "h-10 px-4",
          )}
        >
          Cari
        </Button>
      </div>
    </form>
  );
}

export function SearchBar(props: {
  size?: "default" | "lg";
  className?: string;
}) {
  return (
    <Suspense fallback={<div className="h-24" />}>
      <SearchBarInner {...props} />
    </Suspense>
  );
}
