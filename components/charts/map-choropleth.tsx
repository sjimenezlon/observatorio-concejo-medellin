"use client";

import { useEffect, useMemo, useState } from "react";
import { geoMercator, geoPath } from "d3";
import type { FeatureCollection, Geometry } from "geojson";
import { ChartWrapper } from "./chart-wrapper";
import type { BaseChartProps, ChoroplethDatum } from "@/lib/types/chart";

type ComunaProperties = { codigo?: string; nombre?: string };

type ObMapChoroplethProps = BaseChartProps & {
  data: ChoroplethDatum[];
  geojsonUrl?: string;
  onComunaClick?: (codigo: string) => void;
  onComunaHover?: (datum: ChoroplethDatum | null) => void;
};

export function ObMapChoropleth({
  data,
  title,
  source,
  height = 400,
  className,
  loading,
  geojsonUrl = "/geojson/comunas-medellin.geojson",
  onComunaClick,
  onComunaHover,
}: ObMapChoroplethProps) {
  const [geojson, setGeojson] = useState<FeatureCollection<Geometry, ComunaProperties> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const width = 720;

  useEffect(() => {
    const controller = new AbortController();
    fetch(geojsonUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("No fue posible cargar los límites territoriales.");
        return response.json();
      })
      .then((value) => setGeojson(value as FeatureCollection<Geometry, ComunaProperties>))
      .catch((reason: unknown) => {
        if ((reason as { name?: string }).name !== "AbortError") {
          setError("No fue posible cargar los límites territoriales.");
        }
      });
    return () => controller.abort();
  }, [geojsonUrl]);

  const renderedFeatures = useMemo(() => {
    if (!geojson) return [];
    const projection = geoMercator().fitExtent(
      [[18, 18], [width - 18, height - 18]],
      geojson
    );
    const path = geoPath(projection);
    const datumByCode = new Map(data.map((datum) => [datum.codigo, datum]));

    return geojson.features.map((feature) => {
      const codigo = String(feature.properties?.codigo ?? "");
      const datum = datumByCode.get(codigo);
      return {
        codigo,
        nombre: datum?.nombre ?? feature.properties?.nombre ?? codigo,
        path: path(feature) ?? "",
        datum,
      };
    });
  }, [data, geojson, height]);

  return (
    <ChartWrapper
      title={title}
      source={source}
      height={height}
      className={className}
      loading={loading || (!geojson && !error)}
      error={error}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-labelledby="choropleth-title choropleth-description"
        className="h-auto w-full rounded-xl bg-slate-50"
      >
        <title id="choropleth-title">Mapa por comunas de Medellín</title>
        <desc id="choropleth-description">
          Mapa interactivo. Usa Tab para recorrer las comunas y consultar su valor.
        </desc>
        {renderedFeatures.map((feature) => (
          <path
            key={feature.codigo}
            d={feature.path}
            fill={feature.datum?.color ?? "#e2e8f0"}
            stroke="#ffffff"
            strokeWidth={2}
            role={feature.datum ? "button" : undefined}
            tabIndex={feature.datum ? 0 : undefined}
            aria-label={
              feature.datum
                ? `${feature.nombre}: ${feature.datum.valor.toLocaleString("es-CO")}`
                : `${feature.nombre}: sin dato disponible`
            }
            className={feature.datum ? "cursor-pointer outline-none transition hover:brightness-95 focus:stroke-institucional focus:stroke-[4px]" : undefined}
            onMouseEnter={() => onComunaHover?.(feature.datum ?? null)}
            onMouseLeave={() => onComunaHover?.(null)}
            onFocus={() => onComunaHover?.(feature.datum ?? null)}
            onBlur={() => onComunaHover?.(null)}
            onClick={() => feature.datum && onComunaClick?.(feature.codigo)}
            onKeyDown={(event) => {
              if (feature.datum && (event.key === "Enter" || event.key === " ")) {
                event.preventDefault();
                onComunaClick?.(feature.codigo);
              }
            }}
          />
        ))}
      </svg>
    </ChartWrapper>
  );
}
