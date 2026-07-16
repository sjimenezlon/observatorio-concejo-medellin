"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { MobileSidebar } from "@/components/layout/mobile-sidebar";

export default function MapLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col">
      <a href="#contenido-principal" className="skip-link">Saltar al contenido</a>
      <Header onMobileMenuToggle={() => setMobileMenuOpen(true)} />
      <MobileSidebar
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
      <main id="contenido-principal" tabIndex={-1} className="flex-1 relative overflow-hidden">{children}</main>
    </div>
  );
}
