"use client";

import { ThemeCard } from "./theme-card";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { THEMATIC_LINES } from "@/lib/constants";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

type LineData = {
  mainKpi: { label: string; value: number; unit: string; change: number; positiveIsGood: boolean };
  sparkline: number[];
  count: number;
};

type DashboardCardsSectionProps = {
  serverData?: Record<string, LineData>;
};

export function DashboardCardsSection({ serverData }: DashboardCardsSectionProps) {
  const dataMap = serverData ?? {};

  return (
    <SectionWrapper>
      <div className="mb-8">
        <h2 className="font-serif text-2xl font-bold lg:text-3xl">Líneas temáticas</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Explora los indicadores disponibles. Las tarjetas sin cifra señalan una cobertura pendiente, no un valor estimado.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {THEMATIC_LINES.map((line) => {
          const data = dataMap[line.slug];
          if (!data) {
            const Icon = line.icon;
            return (
              <Link key={line.slug} href={`/tematicas/${line.slug}`}>
                <Card className="group h-full overflow-hidden transition hover:-translate-y-0.5 hover:shadow-card-hover">
                  <div className="h-1" style={{ backgroundColor: line.color }} />
                  <CardHeader className="flex-row items-start justify-between space-y-0 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ backgroundColor: line.bgColor }}>
                        <Icon className="h-5 w-5" style={{ color: line.color }} aria-hidden="true" />
                      </span>
                      <h3 className="text-sm font-semibold">{line.name}</h3>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm font-medium text-muted-foreground">Sin dato verificado disponible</p>
                    <p className="mt-1 text-xs text-muted-foreground">Consulta la sección para revisar cobertura y metodología.</p>
                  </CardContent>
                </Card>
              </Link>
            );
          }
          return (
            <ThemeCard
              key={line.slug}
              slug={line.slug}
              name={line.name}
              color={line.color}
              bgColor={line.bgColor}
              icon={line.icon}
              mainKpi={data.mainKpi}
              sparklineData={data.sparkline}
              indicatorCount={data.count}
            />
          );
        })}
      </div>
    </SectionWrapper>
  );
}
