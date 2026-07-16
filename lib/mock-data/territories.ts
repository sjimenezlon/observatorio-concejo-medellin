import type { TerritoryData } from "./types";

const COMUNAS = [
  ["1", "Popular"], ["2", "Santa Cruz"], ["3", "Manrique"], ["4", "Aranjuez"],
  ["5", "Castilla"], ["6", "Doce de Octubre"], ["7", "Robledo"], ["8", "Villa Hermosa"],
  ["9", "Buenos Aires"], ["10", "La Candelaria"], ["11", "Laureles-Estadio"], ["12", "La América"],
  ["13", "San Javier"], ["14", "El Poblado"], ["15", "Guayabal"], ["16", "Belén"],
] as const;

const CORREGIMIENTOS = [
  ["50", "Palmitas"], ["60", "San Cristóbal"], ["70", "Altavista"],
  ["80", "San Antonio de Prado"], ["90", "Santa Elena"],
] as const;

export const TERRITORIES: TerritoryData[] = [
  ...COMUNAS.map(([codigo, nombre]) => ({ codigo, nombre, tipo: "comuna" as const, poblacion: 0, area_km2: 0 })),
  ...CORREGIMIENTOS.map(([codigo, nombre]) => ({ codigo, nombre, tipo: "corregimiento" as const, poblacion: 0, area_km2: 0 })),
];
