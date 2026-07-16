export type TraceabilityStep = {
  fecha: string;
  estado: string;
  descripcion: string;
  notas?: string;
};

export type InitiativeMock = {
  id: string;
  numero_radicado: string;
  titulo: string;
  descripcion: string;
  tipo: "acuerdo" | "proposicion" | "resolucion" | "debate" | "otro";
  estado: "radicada" | "en_comision" | "primer_debate" | "segundo_debate" | "aprobada" | "archivada" | "retirada";
  fecha_radicacion: string;
  comision: string;
  linea_tematica: string;
  tags: string[];
  autores_ids: string[];
  trazabilidad: TraceabilityStep[];
  documento_url: string | null;
};

// Intentionally empty: only verified database records are shown.
export const MOCK_INICIATIVAS: InitiativeMock[] = [];
