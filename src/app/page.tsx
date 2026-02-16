import { SearchBar } from "@/components/search/search-bar";
import { StatCard } from "@/components/ui/stat-card";
import { Building2, Users, GraduationCap, BookOpen } from "lucide-react";
import { pddiktiFetch } from "@/lib/pddikti-client";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function getStats() {
  try {
    const [ptCount, mahasiswaCount, dosenCount, prodiCount] = await Promise.all(
      [
        pddiktiFetch<{ jumlah: number }>("/pt/count").catch(() => ({
          jumlah: 0,
        })),
        pddiktiFetch<{ jumlah_mahasiswa: number }>(
          "/mahasiswa/count-active",
        ).catch(() => ({
          jumlah_mahasiswa: 0,
        })),
        pddiktiFetch<{ jumlah_dosen: number }>("/dosen/count-active").catch(
          () => ({
            jumlah_dosen: 0,
          }),
        ),
        pddiktiFetch<{ jumlah: number }>("/prodi/count").catch(() => ({
          jumlah: 0,
        })),
      ],
    );
    return {
      pt: ptCount.jumlah,
      mahasiswa: mahasiswaCount.jumlah_mahasiswa,
      dosen: dosenCount.jumlah_dosen,
      prodi: prodiCount.jumlah,
    };
  } catch {
    return { pt: 0, mahasiswa: 0, dosen: 0, prodi: 0 };
  }
}

export default async function HomePage() {
  const stats = await getStats();

  return (
    <div className="flex flex-col items-center">
      {/* ── Hero section ──────────────────────────────── */}
      <section className="relative w-full max-w-3xl py-16 text-center sm:py-24 animate-fade-up">
        {/* Decorative glow */}
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-primary/8 blur-3xl" />

        <h1 className="relative text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          <span className="bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent">
            PDDikti
          </span>{" "}
          Data Explorer
        </h1>
        <p className="relative mt-4 text-base text-muted-foreground sm:text-lg max-w-xl mx-auto">
          Jelajahi data pendidikan tinggi Indonesia — perguruan tinggi, program
          studi, dosen, dan mahasiswa dari satu tempat.
        </p>

        <div className="relative mt-8">
          <SearchBar size="lg" />
        </div>
      </section>

      {/* ── Stats grid ────────────────────────────────── */}
      <section className="w-full grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
        <StatCard
          label="Perguruan Tinggi"
          value={stats.pt}
          icon={<Building2 className="h-5 w-5" />}
          description="Terdaftar di PDDikti"
          delay={1}
        />
        <StatCard
          label="Program Studi"
          value={stats.prodi}
          icon={<BookOpen className="h-5 w-5" />}
          description="Program aktif nasional"
          delay={2}
        />
        <StatCard
          label="Dosen Aktif"
          value={stats.dosen}
          icon={<Users className="h-5 w-5" />}
          description="Seluruh Indonesia"
          delay={3}
        />
        <StatCard
          label="Mahasiswa Aktif"
          value={stats.mahasiswa}
          icon={<GraduationCap className="h-5 w-5" />}
          description="Terdaftar aktif"
          delay={4}
        />
      </section>

      {/* ── Quick links ───────────────────────────────── */}
      <section className="w-full mt-12 mb-8 animate-fade-up stagger-5">
        <h2 className="text-lg font-semibold mb-4">
          Jelajahi Berdasarkan Kategori
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              href: "/search?type=pt",
              label: "Perguruan Tinggi",
              icon: Building2,
              color: "text-teal",
            },
            {
              href: "/search?type=prodi",
              label: "Program Studi",
              icon: BookOpen,
              color: "text-chart-3",
            },
            {
              href: "/search?type=dosen",
              label: "Dosen",
              icon: Users,
              color: "text-amber",
            },
            {
              href: "/search?type=mhs",
              label: "Mahasiswa",
              icon: GraduationCap,
              color: "text-chart-5",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col items-center gap-2 rounded-xl border border-border/50 bg-card p-6 text-center transition-all duration-200 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 hover:-translate-y-0.5"
            >
              <item.icon
                className={`h-8 w-8 ${item.color} transition-transform duration-200 group-hover:scale-110`}
              />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
