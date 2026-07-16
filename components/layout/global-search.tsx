"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { NAV_GROUPS } from "@/lib/constants";

const SEARCH_ITEMS = NAV_GROUPS.flatMap((group) =>
  group.items.map((item) => ({
    ...item,
    group: group.label,
    searchText: `${item.label} ${group.label}`
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase(),
  }))
);

export function GlobalSearch() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => {
    const normalized = query
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    if (!normalized) return SEARCH_ITEMS.slice(0, 6);
    return SEARCH_ITEMS.filter((item) => item.searchText.includes(normalized)).slice(0, 8);
  }, [query]);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  function navigate(index: number) {
    const result = results[index];
    if (!result) return;
    setOpen(false);
    setQuery("");
    router.push(result.href);
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          navigate(activeIndex);
        }}
      >
        <label htmlFor="global-search" className="sr-only">
          Buscar secciones del observatorio
        </label>
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id="global-search"
          type="search"
          role="combobox"
          aria-autocomplete="list"
          aria-haspopup="listbox"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActiveIndex((index) => Math.min(index + 1, results.length - 1));
            }
            if (event.key === "ArrowUp") {
              event.preventDefault();
              setActiveIndex((index) => Math.max(index - 1, 0));
            }
            if (event.key === "Escape") setOpen(false);
          }}
          placeholder="Buscar sección…"
          autoComplete="off"
          aria-expanded={open}
          aria-controls="global-search-results"
          aria-activedescendant={open && results[activeIndex] ? `search-result-${activeIndex}` : undefined}
          className="h-11 w-full rounded-xl border bg-muted/45 pl-10 pr-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-institucional focus:bg-background focus:ring-4 focus:ring-institucional/10"
        />
      </form>

      {open && (
        <div
          id="global-search-results"
          role="listbox"
          aria-label="Resultados de búsqueda"
          className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-[70] overflow-hidden rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-xl"
        >
          {results.length ? (
            results.map((result, index) => {
              const Icon = result.icon;
              return (
                <button
                  id={`search-result-${index}`}
                  key={result.href}
                  type="button"
                  role="option"
                  aria-selected={activeIndex === index}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => navigate(index)}
                  className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition ${
                    activeIndex === index ? "bg-institucional/10 text-institucional" : "hover:bg-muted"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">{result.label}</span>
                  <span className="text-[11px] text-muted-foreground">{result.group}</span>
                </button>
              );
            })
          ) : (
            <p className="px-3 py-4 text-sm text-muted-foreground">
              No encontramos una sección con ese nombre.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
