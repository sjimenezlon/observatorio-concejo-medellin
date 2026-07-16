"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Calendar, FileText, Inbox } from "lucide-react";

const ESTADO_COLORS: Record<string, string> = {
  radicada: "bg-gray-100 text-gray-700",
  en_comision: "bg-blue-100 text-blue-700",
  primer_debate: "bg-amber-100 text-amber-700",
  segundo_debate: "bg-purple-100 text-purple-700",
  aprobada: "bg-green-100 text-green-700",
  archivada: "bg-red-100 text-red-700",
  retirada: "bg-orange-100 text-orange-700",
};

const ESTADO_LABELS: Record<string, string> = {
  radicada: "Radicada",
  en_comision: "En comision",
  primer_debate: "Primer debate",
  segundo_debate: "Segundo debate",
  aprobada: "Aprobada",
  archivada: "Archivada",
  retirada: "Retirada",
};

type Initiative = {
  id: string;
  radicado: string;
  titulo: string;
  tipo: string;
  estado: string;
  fecha: string;
  linea: string;
};

type Props = {
  serverInitiatives?: Initiative[] | null;
};

export function RecentInitiativesSection({ serverInitiatives }: Props) {
  const initiatives = serverInitiatives ?? [];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Últimas iniciativas
            </h2>
            <p className="mt-1 text-muted-foreground">
              Seguimiento en tiempo real de la actividad legislativa del Concejo
            </p>
          </div>
          <Button variant="outline" asChild className="hidden sm:flex">
            <Link href="/iniciativas">
              Ver todas
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {initiatives.length === 0 ? (
          <div className="rounded-2xl border border-dashed bg-muted/25 px-6 py-10 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-muted text-muted-foreground">
              <Inbox className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-semibold">Aún no hay iniciativas verificadas</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
              Esta sección se activará cuando existan registros con radicado, fecha y trazabilidad validados. No mostramos ejemplos como si fueran datos oficiales.
            </p>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {initiatives.map((initiative) => (
            <Card key={initiative.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <FileText className="h-3.5 w-3.5" />
                    <span className="font-mono">{initiative.radicado}</span>
                    <span>•</span>
                    <span className="capitalize">{initiative.tipo}</span>
                  </div>
                  <Badge className={ESTADO_COLORS[initiative.estado] ?? "bg-gray-100 text-gray-700"} variant="secondary">
                    {ESTADO_LABELS[initiative.estado] ?? initiative.estado}
                  </Badge>
                </div>
                <CardTitle className="text-sm leading-snug">{initiative.titulo}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{new Date(initiative.fecha).toLocaleDateString("es-CO", { day: "numeric", month: "short", year: "numeric" })}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">{initiative.linea}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        )}

        <div className="mt-6 text-center sm:hidden">
          <Button variant="outline" asChild>
            <Link href="/iniciativas">
              Ver todas las iniciativas
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
