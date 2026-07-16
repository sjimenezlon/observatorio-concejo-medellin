import type { Metadata } from "next";
import { Suspense } from "react";
import { BarChart3, Database, ShieldCheck } from "lucide-react";
import { AccessForm } from "./access-form";

export const metadata: Metadata = {
  title: "Acceso",
  robots: { index: false, follow: false, noarchive: true },
};

export default function AccessPage() {
  return (
    <main className="min-h-screen bg-institucional px-4 py-8 text-white sm:py-12">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-5xl items-center gap-8 lg:grid-cols-[1.05fr_.95fr]">
        <section className="max-w-xl">
          <div className="mb-8 inline-flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/10 font-serif text-lg font-bold">
              OD
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-dorado-300">
                Concejo Distrital de Medellín
              </p>
              <p className="font-serif text-xl font-bold">Observatorio Distrital</p>
            </div>
          </div>

          <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
            Datos para comprender y hacer seguimiento a Medellín.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/75">
            Consulta indicadores, fuentes y actividad legislativa en un espacio interno con trazabilidad metodológica.
          </p>

          <ul className="mt-8 grid gap-3 text-sm text-white/80 sm:grid-cols-3 lg:grid-cols-1">
            {[
              [BarChart3, "Indicadores por línea temática"],
              [Database, "Fuentes y fechas de actualización"],
              [ShieldCheck, "Acceso protegido y uso responsable"],
            ].map(([Icon, label]) => {
              const ItemIcon = Icon as typeof BarChart3;
              return (
                <li key={label as string} className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10">
                    <ItemIcon className="h-4 w-4 text-dorado-300" aria-hidden="true" />
                  </span>
                  {label as string}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-3xl border border-white/15 bg-white p-6 text-foreground shadow-2xl shadow-black/20 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-institucional/70">
            Acceso interno
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold">Bienvenido</h2>
          <p className="mb-6 mt-2 text-sm leading-relaxed text-muted-foreground">
            Ingresa la clave autorizada. No compartas capturas, enlaces ni datos fuera del equipo sin validación previa.
          </p>
          <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-muted" />}>
            <AccessForm />
          </Suspense>
          <p className="mt-6 border-t pt-4 text-xs leading-relaxed text-muted-foreground">
            Este entorno puede contener información en validación. Verifica fuente, periodo y cobertura antes de usar una cifra.
          </p>
        </section>
      </div>
    </main>
  );
}
