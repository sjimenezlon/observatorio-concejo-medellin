"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BookCheck,
  Database,
  FileSearch,
  Map,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LandingSummary } from "@/lib/services/landing";

const quickLinks = [
  { label: "Explorar indicadores", detail: "Seis líneas temáticas", href: "/tematicas", icon: BarChart3 },
  { label: "Consultar el mapa", detail: "Cobertura territorial", href: "/mapa", icon: Map },
  { label: "Revisar iniciativas", detail: "Estado y trazabilidad", href: "/iniciativas", icon: FileSearch },
  { label: "Ver metodología", detail: "Fuentes y definiciones", href: "/anexo-tecnico", icon: BookCheck },
];

export function HeroSection({ summary }: { summary: LandingSummary }) {
  const updatedLabel = summary.updatedAt
    ? new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", year: "numeric" }).format(
        new Date(summary.updatedAt)
      )
    : "Actualización pendiente";

  const stats = [
    { label: "Indicadores activos", value: summary.indicatorCount, icon: BarChart3 },
    { label: "Territorios registrados", value: summary.territoryCount, icon: Map },
    { label: "Iniciativas verificadas", value: summary.initiativeCount, icon: FileSearch },
    { label: "Fuentes documentadas", value: summary.sourceCount, icon: Database },
  ];

  return (
    <section className="relative overflow-hidden bg-institucional text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(201,169,78,.2),transparent_34%),linear-gradient(135deg,rgba(255,255,255,.05),transparent_45%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/85">
              <ShieldCheck className="h-4 w-4 text-dorado-300" aria-hidden="true" />
              Entorno interno · última revisión: {updatedLabel}
            </div>

            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-dorado-300">
              Concejo Distrital de Medellín
            </p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold leading-[1.08] sm:text-5xl xl:text-6xl">
              Evidencia clara para hacer seguimiento a la ciudad.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              Consulta indicadores, tendencias y fuentes de Medellín en un solo lugar. Cada cifra debe leerse con su periodo, cobertura y nota metodológica.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="min-h-12 bg-dorado text-institucional hover:bg-dorado-300" asChild>
                <Link href="/tematicas">
                  Explorar indicadores
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="min-h-12 border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white" asChild>
                <Link href="/anexo-tecnico">Entender los datos</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.08 }} className="rounded-3xl border border-white/15 bg-white/10 p-4 shadow-2xl shadow-black/10 backdrop-blur-sm sm:p-6">
            <p className="mb-4 text-sm font-semibold text-white">¿Qué quieres consultar?</p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {quickLinks.map((link) => (
                <Link key={link.href} href={link.href} className="group flex min-h-[76px] items-center gap-3 rounded-2xl border border-white/10 bg-white/[.06] p-3.5 transition hover:border-dorado/50 hover:bg-white/10">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-dorado/15 text-dorado-300">
                    <link.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{link.label}</span>
                    <span className="mt-0.5 block text-xs text-white/60">{link.detail}</span>
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        <dl className="mt-10 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/15 bg-black/10 lg:mt-14 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={stat.label} className={`p-4 sm:p-5 ${index % 2 ? "border-l border-white/10" : ""} ${index > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${index === 2 ? "lg:border-l" : ""}`}>
              <dt className="flex items-center gap-2 text-xs text-white/65">
                <stat.icon className="h-4 w-4 text-dorado-300" aria-hidden="true" />
                {stat.label}
              </dt>
              <dd className="mt-2 font-serif text-3xl font-bold text-white">
                {stat.value.toLocaleString("es-CO")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
