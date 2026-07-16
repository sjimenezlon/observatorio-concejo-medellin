export type ProductoMock = {
  id: string;
  titulo: string;
  slug: string;
  tipo: "informe" | "boletin" | "infografia" | "video" | "podcast" | "otro";
  descripcion: string;
  contenido: string;
  imagen_url: string | null;
  linea_tematica: string;
  fecha_publicacion: string;
  tags: string[];
  autor: string;
  descargas: number;
  paginas?: number;
};

// Intentionally empty: production must never fall back to invented publications.
export const MOCK_PRODUCTOS: ProductoMock[] = [];
