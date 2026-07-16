"use client";

import { THEMATIC_LINES } from "@/lib/constants";
import { AlertCircle } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import type { ThematicMockData } from "@/lib/mock-data/types";

import { HeaderSection } from "./header-section";
import { KpiRow } from "./kpi-row";
import { TimeSeriesSection } from "./time-series-section";
import { ComparativeBarSection } from "./comparative-bar-section";
import { AreaBreakdownSection } from "./area-breakdown-section";
import { TerritorialTable } from "./territorial-table";
import { RelatedInitiativesSection } from "./related-initiatives-section";

type ThematicDashboardProps = {
  slug: string;
  serverData?: ThematicMockData;
};

export function ThematicDashboard({ slug, serverData }: ThematicDashboardProps) {
  const data = serverData;
  const line = THEMATIC_LINES.find((l) => l.slug === slug);

  if (!data || !line) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
        <EmptyState
          icon={AlertCircle}
          title="Datos no disponibles"
          description="Los datos para esta linea tematica aun no estan disponibles. Estamos trabajando para incorporarlos pronto."
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6 space-y-8">
      <HeaderSection slug={slug} />
      <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm leading-relaxed text-blue-950">
        Solo se muestran cifras recuperadas de las fuentes conectadas. La ausencia de una gráfica indica falta de cobertura; no se completa con estimaciones.
      </div>
      {data.kpis.length > 0 ? <KpiRow kpis={data.kpis} lineColor={line.color} /> : (
        <EmptyState icon={AlertCircle} title="Sin indicadores verificados" description="No hay cifras validadas disponibles para esta línea temática." />
      )}
      {data.timeSeries.length > 0 && <TimeSeriesSection
        timeSeries={data.timeSeries}
        timeSeriesKeys={data.timeSeriesKeys}
        annotations={data.annotations}
      />}
      {data.comunaComparison.length > 0 && <ComparativeBarSection
        comunaComparison={data.comunaComparison}
        lineColor={line.color}
      />}
      {data.areaBreakdown.length > 0 && <AreaBreakdownSection
        areaBreakdown={data.areaBreakdown}
        areaBreakdownKeys={data.areaBreakdownKeys}
      />}
      {data.comunaComparison.length > 0 && <TerritorialTable comunaComparison={data.comunaComparison} />}
      {data.relatedInitiatives.length > 0 && <RelatedInitiativesSection
        relatedInitiatives={data.relatedInitiatives}
      />}
    </div>
  );
}
