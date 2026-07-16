export type MapIndicatorOption = {
  value: string;
  label: string;
  unit: string;
  colorScale: string[];
  positiveIsGood: boolean;
};

export const MAP_INDICATOR_OPTIONS: MapIndicatorOption[] = [
  { value: "homicidios_tasa", label: "Tasa de homicidios", unit: "por 100 mil habitantes", colorScale: [], positiveIsGood: false },
  { value: "hurtos_total", label: "Hurtos", unit: "casos", colorScale: [], positiveIsGood: false },
  { value: "cobertura_educativa", label: "Cobertura educativa", unit: "%", colorScale: [], positiveIsGood: true },
  { value: "desempleo", label: "Tasa de desempleo", unit: "%", colorScale: [], positiveIsGood: false },
  { value: "pm25", label: "PM2.5 promedio", unit: "µg/m³", colorScale: [], positiveIsGood: false },
  { value: "accidentes", label: "Incidentes viales", unit: "casos", colorScale: [], positiveIsGood: false },
  { value: "vacunacion", label: "Cobertura de vacunación", unit: "%", colorScale: [], positiveIsGood: true },
  { value: "satisfaccion_transporte", label: "Satisfacción con el transporte", unit: "%", colorScale: [], positiveIsGood: true },
];
