import { ProductosPageClient } from "./_components/productos-page-client";
import { getProductos } from "@/lib/services/productos";

export const metadata = { title: "Productos y Publicaciones" };

export default async function ProductosPage() {
  const products = await getProductos();
  return <ProductosPageClient products={products} />;
}
