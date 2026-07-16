"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, LoaderCircle, LockKeyhole } from "lucide-react";

function safeInternalPath(value: string | null) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}

export function AccessForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/acceso", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setError(data.error ?? "No fue posible validar el acceso.");
        return;
      }

      router.replace(safeInternalPath(searchParams.get("next")));
      router.refresh();
    } catch {
      setError("No fue posible conectar. Revisa tu conexión e intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="access-password" className="mb-2 block text-sm font-semibold">
          Clave de acceso
        </label>
        <div className="relative">
          <LockKeyhole
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="access-password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
            minLength={1}
            maxLength={256}
            aria-describedby={error ? "access-error access-help" : "access-help"}
            aria-invalid={Boolean(error)}
            className="h-12 w-full rounded-xl border bg-background pl-10 pr-12 text-base outline-none transition focus:border-institucional focus:ring-4 focus:ring-institucional/10"
          />
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label={showPassword ? "Ocultar clave" : "Mostrar clave"}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        <p id="access-help" className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Usa la clave compartida por el equipo responsable. La sesión se cierra automáticamente.
        </p>
      </div>

      {error && (
        <p
          id="access-error"
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading || !password}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-institucional px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-institucional-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {loading ? "Verificando…" : "Ingresar al observatorio"}
      </button>
    </form>
  );
}
