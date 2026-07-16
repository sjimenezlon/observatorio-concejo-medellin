import { notFound } from "next/navigation";
import { getProductoBySlug, getProductos } from "@/lib/services/productos";
import { ProductDetail } from "./_components/product-detail";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const products = await getProductos();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await getProductoBySlug(slug);
  if (!product) return { title: "No encontrado" };
  return { title: product.titulo };
}

export default async function ProductoDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductoBySlug(slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
