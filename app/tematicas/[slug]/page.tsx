import { notFound } from "next/navigation";
import { THEMATIC_LINES } from "@/lib/constants";
import { getThematicData } from "@/lib/services/indicadores";
import { ThematicDashboard } from "./_components/thematic-dashboard";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return THEMATIC_LINES.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const line = THEMATIC_LINES.find((l) => l.slug === slug);
  if (!line) return { title: "No encontrado" };
  return { title: `${line.name} | Dashboard` };
}

export default async function TematicaDetailPage({ params }: Props) {
  const { slug } = await params;
  const line = THEMATIC_LINES.find((l) => l.slug === slug);
  if (!line) notFound();

  const data = await getThematicData(slug);

  return <ThematicDashboard slug={slug} serverData={data} />;
}
