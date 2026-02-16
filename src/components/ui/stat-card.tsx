import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  description?: string;
  className?: string;
  delay?: number;
}

export function StatCard({
  label,
  value,
  icon,
  description,
  className,
  delay = 0,
}: StatCardProps) {
  const staggerClass = delay > 0 ? `stagger-${Math.min(delay, 6)}` : "";

  return (
    <Card
      className={cn(
        "group relative overflow-hidden border-border/50 transition-all duration-300 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5",
        "animate-fade-up",
        staggerClass,
        className,
      )}
    >
      <CardContent className="flex items-start gap-4 p-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">
            {typeof value === "number" ? value.toLocaleString("id-ID") : value}
          </p>
          {description && (
            <p className="mt-0.5 text-xs text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </CardContent>

      {/* Subtle accent line left edge */}
      <div className="absolute left-0 top-0 h-full w-0.5 bg-primary/0 transition-all duration-300 group-hover:bg-primary/60" />
    </Card>
  );
}
