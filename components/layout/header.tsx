"use client";

import Link from "next/link";
import { LogOut, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_NAME } from "@/lib/constants";
import { GlobalSearch } from "./global-search";

type HeaderProps = {
  onMobileMenuToggle: () => void;
};

export function Header({ onMobileMenuToggle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center gap-2 px-3 sm:gap-4 sm:px-4 lg:px-6">
        <Button
          variant="ghost"
          size="icon"
          className="h-11 w-11 shrink-0 lg:hidden"
          onClick={onMobileMenuToggle}
          aria-label="Abrir menú principal"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <Link href="/" className="flex shrink-0 items-center gap-2 rounded-lg" aria-label="Ir al panel general">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-institucional text-sm font-bold text-white shadow-sm">
            OD
          </div>
          <div className="hidden xl:block">
            <p className="text-sm font-semibold leading-none">{SITE_NAME}</p>
            <p className="text-xs text-muted-foreground">Concejo de Medellín</p>
          </div>
        </Link>

        <div className="mx-auto min-w-0 max-w-xl flex-1">
          <GlobalSearch />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900 md:inline-flex">
            Uso interno
          </span>
          <Button variant="outline" size="sm" className="hidden h-11 lg:flex" asChild>
            <Link href="/anexo-tecnico">Anexo técnico</Link>
          </Button>
          <form action="/api/salir" method="post">
            <Button variant="ghost" size="icon" type="submit" className="h-11 w-11" aria-label="Cerrar sesión">
              <LogOut className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </header>
  );
}
