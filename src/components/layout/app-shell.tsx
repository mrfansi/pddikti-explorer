"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  GraduationCap,
  Users,
  Building2,
  BookOpen,
  BarChart3,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { useState } from "react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Pencarian", icon: Search },
  { href: "/statistik", label: "Statistik", icon: BarChart3 },
  { href: "/search?type=pt", label: "Perguruan Tinggi", icon: Building2 },
  { href: "/search?type=prodi", label: "Program Studi", icon: BookOpen },
  { href: "/search?type=dosen", label: "Dosen", icon: Users },
  { href: "/search?type=mhs", label: "Mahasiswa", icon: GraduationCap },
];

function NavItem({
  href,
  label,
  icon: Icon,
  isActive,
  onClick,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all duration-200",
        isActive
          ? "bg-primary/10 text-primary"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <Icon className="h-4 w-4 shrink-0" />
      {label}
    </Link>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* ── Top navbar ──────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Logo + Mobile menu */}
          <div className="flex items-center gap-3">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden h-9 w-9"
                >
                  {open ? (
                    <X className="h-4 w-4" />
                  ) : (
                    <Menu className="h-4 w-4" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-4">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="mb-6 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold text-sm">
                    PD
                  </div>
                  <span className="font-semibold text-sm">PDDikti Explorer</span>
                </div>
                <nav className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => (
                    <NavItem
                      key={item.href}
                      {...item}
                      isActive={pathname === item.href}
                      onClick={() => setOpen(false)}
                    />
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold text-sm">
                PD
              </div>
              <span className="hidden font-semibold sm:inline-block">
                PDDikti Explorer
              </span>
            </Link>
          </div>

          {/* Center: Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <item.icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: Theme toggle */}
          <ThemeToggle />
        </div>
      </header>

      {/* ── Main content ────────────────────────────────── */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {children}
      </main>

      {/* ── Footer ──────────────────────────────────────── */}
      <footer className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground">
        <div className="mx-auto max-w-7xl px-4">
          Data bersumber dari{" "}
          <a
            href="https://pddikti.kemdiktisaintek.go.id"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            PDDikti Kemdiktisaintek
          </a>
          . Ini adalah proyek tidak resmi.
        </div>
      </footer>
    </div>
  );
}
