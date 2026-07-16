import { MOCK_PRODUCTOS, type ProductoMock } from "@/lib/mock-data/productos";

export async function getProductos(): Promise<ProductoMock[]> {
  return MOCK_PRODUCTOS;
}

export async function getProductoBySlug(slug: string): Promise<ProductoMock | undefined> {
  return MOCK_PRODUCTOS.find((p) => p.slug === slug);
}
