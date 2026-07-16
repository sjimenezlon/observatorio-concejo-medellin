"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { ObMapChoropleth } from "@/components/charts/map-choropleth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatNumber } from "@/lib/utils";
import { getSequentialColor } from "@/components/charts/chart-colors";
import type { ChoroplethDatum } from "@/lib/types/chart";
import Link from "next/link";
import { ArrowRight, MapPinned } from "lucide-react";

const indicators = [
  { value: "homicidios", label: "Tasa de homicidios" },
  { value: "desempleo", label: "Tasa de desempleo" },
  { value: "pm25", label: "PM2.5 promedio" },
  { value: "cobertura_edu", label: "Cobertura educativa" },
];

type CityPulseSectionProps = {
  serverChoroplethData?: Record<string, ChoroplethDatum[]>;
};

export function CityPulseSection({ serverChoroplethData }: CityPulseSectionProps) {
  const availableIndicators = indicators.filter((indicator) => serverChoroplethData?.[indicator.value]?.length);
  const [selectedIndicator, setSelectedIndicator] = useState(availableIndicators[0]?.value ?? "");
  const [hoveredComuna, setHoveredComuna] = useState<ChoroplethDatum | null>(null);

  const choroplethMap = serverChoroplethData ?? {};

  if (!availableIndicators.length) {
    return (
      <SectionWrapper className="bg-muted/25">
        <div className="grid items-center gap-6 rounded-3xl border bg-background p-6 sm:p-8 lg:grid-cols-[auto_1fr_auto]">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-institucional/10 text-institucional">
            <MapPinned className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-serif text-2xl font-bold">Cobertura territorial en preparación</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Aún no hay valores por comuna con cobertura suficiente para comparar. El mapa no mostrará estimaciones ni datos de ejemplo como si fueran oficiales.
            </p>
          </div>
          <Link href="/anexo-tecnico" className="inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 text-sm font-semibold text-institucional hover:bg-muted">
            Revisar fuentes <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </SectionWrapper>
    );
  }

  const data = choroplethMap[selectedIndicator] || [];
  const values = data.map((d) => d.valor);
  const min = Math.min(...values);
  const max = Math.max(...values);

  const coloredData = data.map((d) => ({
    ...d,
    color: getSequentialColor(d.valor, min, max),
  }));

  return (
    <SectionWrapper>
      <div className="mb-8">
        <h2 className="font-serif text-2xl font-bold lg:text-3xl">Pulso de la Ciudad</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Explora indicadores a nivel de comuna. Selecciona un indicador y haz hover
          sobre cada zona para ver el detalle.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="mb-4">
            <Select value={selectedIndicator} onValueChange={setSelectedIndicator}>
              <SelectTrigger className="w-64"><SelectValue /></SelectTrigger>
              <SelectContent>
                {availableIndicators.map((ind) => (
                  <SelectItem key={ind.value} value={ind.value}>{ind.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <ObMapChoropleth data={coloredData} height={450} onComunaHover={setHoveredComuna} />
        </div>
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">
                {hoveredComuna ? hoveredComuna.nombre : "Seleccione una comuna"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {hoveredComuna ? (
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Codigo</p>
                    <p className="font-medium">{hoveredComuna.codigo}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Valor</p>
                    <p className="text-2xl font-bold">{formatNumber(hoveredComuna.valor, 1)}</p>
                  </div>
                  <div className="h-3 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${((hoveredComuna.valor - min) / (max - min)) * 100}%`,
                        backgroundColor: getSequentialColor(hoveredComuna.valor, min, max),
                      }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Rango: {formatNumber(min, 1)} — {formatNumber(max, 1)}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Pase el cursor sobre una comuna en el mapa para ver detalles.
                </p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-base">Ranking</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {[...data].sort((a, b) => b.valor - a.valor).slice(0, 5).map((d, i) => (
                <div key={d.codigo} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{i + 1}. {d.nombre}</span>
                  <span className="font-medium">{formatNumber(d.valor, 1)}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
}
