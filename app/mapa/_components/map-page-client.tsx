"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, DatabaseZap, MapPinned } from "lucide-react";
import { ObMapChoropleth } from "@/components/charts/map-choropleth";
import { getSequentialColor } from "@/components/charts/chart-colors";
import { formatNumber } from "@/lib/utils";
import { TERRITORIES } from "@/lib/mock-data/territories";
import type { MapIndicatorOption } from "@/lib/mock-data/map-indicators";
import type { MapIndicatorData } from "@/lib/mock-data/types";
import type { ChoroplethDatum } from "@/lib/types/chart";

type MapPageClientProps = {
  serverIndicatorData?: MapIndicatorData[];
  serverIndicatorOptions?: MapIndicatorOption[];
};

export function MapPageClient({ serverIndicatorData = [], serverIndicatorOptions = [] }: MapPageClientProps) {
  const indicatorKeys = useMemo(
    () => [...new Set(serverIndicatorData.map((item) => item.indicador))],
    [serverIndicatorData]
  );
  const [selectedIndicator, setSelectedIndicator] = useState(indicatorKeys[0] ?? "");
  const availableYears = useMemo(
    () => [...new Set(serverIndicatorData.filter((item) => item.indicador === selectedIndicator).map((item) => item.year))].sort((a, b) => b - a),
    [selectedIndicator, serverIndicatorData]
  );
  const [selectedYear, setSelectedYear] = useState(availableYears[0] ?? 0);
  const [selectedComuna, setSelectedComuna] = useState<ChoroplethDatum | null>(null);

  const effectiveYear = availableYears.includes(selectedYear) ? selectedYear : (availableYears[0] ?? 0);

  const currentOption = serverIndicatorOptions.find((option) => option.value === selectedIndicator);
  const mapData = useMemo(() => {
    const rows = serverIndicatorData.filter(
      (item) => item.indicador === selectedIndicator && item.year === effectiveYear
    );
    const values = rows.map((item) => item.valor);
    const min = values.length ? Math.min(...values) : 0;
    const max = values.length ? Math.max(...values) : 0;
    return rows.map((row) => {
      const code = row.territorio_codigo.padStart(2, "0");
      const territory = TERRITORIES.find((item) => item.codigo === String(Number(code)));
      return {
        codigo: `COM${code}`,
        nombre: territory?.nombre ?? `Comuna ${Number(code)}`,
        valor: row.valor,
        color: getSequentialColor(row.valor, min, max || min + 1),
      } satisfies ChoroplethDatum;
    });
  }, [effectiveYear, selectedIndicator, serverIndicatorData]);

  if (!serverIndicatorData.length || !indicatorKeys.length) {
    return (
      <div className="h-full overflow-y-auto bg-muted/20">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:py-16 lg:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-institucional/70">Mapa distrital</p>
            <h1 className="mt-2 font-serif text-4xl font-bold">La cobertura territorial está en preparación</h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              La base aún no contiene valores por comuna con cobertura suficiente. Por integridad de la información, no completamos el mapa con datos simulados.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border bg-background p-6">
              <MapPinned className="h-6 w-6 text-institucional" aria-hidden="true" />
              <h2 className="mt-4 font-semibold">Qué hace falta</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Un indicador con valores comparables para las comunas, un mismo periodo y una fuente territorial documentada.
              </p>
            </div>
            <div className="rounded-2xl border bg-background p-6">
              <DatabaseZap className="h-6 w-6 text-institucional" aria-hidden="true" />
              <h2 className="mt-4 font-semibold">Mientras tanto</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Puedes consultar indicadores distritales y revisar las fuentes disponibles en el anexo técnico.
              </p>
              <Link href="/anexo-tecnico" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-institucional hover:underline">
                Revisar anexo técnico <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-muted/20">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 lg:px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-institucional/70">Mapa distrital</p>
          <h1 className="mt-1 font-serif text-3xl font-bold">Comparación por comunas</h1>
          <p className="mt-2 text-sm text-muted-foreground">Selecciona indicador y periodo. Recorre el mapa con el cursor o el teclado.</p>
        </div>

        <div className="grid gap-4 rounded-2xl border bg-background p-4 sm:grid-cols-2">
          <label className="text-sm font-medium">
            Indicador
            <select value={selectedIndicator} onChange={(event) => { setSelectedIndicator(event.target.value); setSelectedYear(0); }} className="mt-2 h-11 w-full rounded-lg border bg-background px-3 text-sm">
              {indicatorKeys.map((key) => (
                <option key={key} value={key}>{serverIndicatorOptions.find((option) => option.value === key)?.label ?? key}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">
            Periodo
            <select value={effectiveYear} onChange={(event) => setSelectedYear(Number(event.target.value))} className="mt-2 h-11 w-full rounded-lg border bg-background px-3 text-sm">
              {availableYears.map((year) => <option key={year} value={year}>{year}</option>)}
            </select>
          </label>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <ObMapChoropleth
            data={mapData}
            height={560}
            source={`${currentOption?.label ?? selectedIndicator} · periodo ${effectiveYear}`}
            onComunaHover={setSelectedComuna}
          />
          <aside className="space-y-4">
            <div className="rounded-2xl border bg-background p-5" aria-live="polite">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Detalle</p>
              {selectedComuna ? (
                <>
                  <h2 className="mt-2 font-serif text-2xl font-bold">{selectedComuna.nombre}</h2>
                  <p className="mt-4 text-3xl font-bold text-institucional">{formatNumber(selectedComuna.valor, 1)}</p>
                  <p className="text-sm text-muted-foreground">{currentOption?.unit}</p>
                </>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Selecciona o enfoca una comuna para consultar su valor.</p>
              )}
            </div>
            <div className="rounded-2xl border bg-background p-5">
              <h2 className="font-semibold">Valores disponibles</h2>
              <ol className="mt-3 space-y-2">
                {[...mapData].sort((a, b) => b.valor - a.valor).map((item) => (
                  <li key={item.codigo} className="flex items-center justify-between gap-3 text-sm">
                    <span className="truncate text-muted-foreground">{item.nombre}</span>
                    <span className="font-semibold tabular-nums">{formatNumber(item.valor, 1)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
