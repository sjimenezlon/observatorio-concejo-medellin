# Observatorio Distrital del Concejo de Medellín

Herramienta interna para consultar indicadores, cobertura territorial, fuentes y actividad legislativa del Distrito de Medellín. La interfaz separa los datos verificados de los contenidos de demostración y exige revisar periodo, fuente y cobertura antes de citar una cifra.

**Producción:** [observatorio-concejo-medellin-omega.vercel.app](https://observatorio-concejo-medellin-omega.vercel.app)

## Principios del proyecto

- No presentar datos simulados como información oficial.
- Mostrar estados vacíos cuando una fuente todavía no tiene cobertura suficiente.
- Mantener credenciales y acceso a Supabase exclusivamente en el servidor.
- Proteger páginas y API con una sesión firmada, privada y con vencimiento.
- Conservar trazabilidad metodológica para cada indicador.
- Validar tipos, estilo, compilación y dependencias antes de desplegar.

## Funcionalidades

- Panel general con conteos reales y fecha de actualización.
- Seis líneas temáticas con indicadores y series disponibles.
- Mapa accesible por teclado cuando existen datos comparables por comuna.
- Repositorio de iniciativas sin registros ficticios en producción.
- Publicaciones desactivadas hasta contar con contenidos validados.
- Anexo técnico con fuentes, metodología y definiciones.
- Asistente de IA opcional, con advertencia de verificación y límites de entrada.

## Tecnología

| Capa | Tecnología |
| --- | --- |
| Aplicación | Next.js 16, React 19, TypeScript |
| Interfaz | Tailwind CSS, Radix UI, Framer Motion |
| Gráficas y mapa | Recharts y D3 |
| Datos | Supabase/PostgreSQL con RLS |
| Despliegue | Vercel |

## Desarrollo local

Requisitos: Node.js 24 y npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

En desarrollo, si `SITE_PASS` y `SITE_TOKEN` están vacíos, la aplicación permite navegar localmente. Producción exige ambas variables.

Variables obligatorias en producción:

- `SITE_PASS`: clave compartida de acceso;
- `SITE_TOKEN`: secreto largo y aleatorio para firmar sesiones;
- `NEXT_PUBLIC_SUPABASE_URL`: URL del proyecto Supabase;
- `SUPABASE_SERVICE_ROLE_KEY`: credencial de servidor; nunca debe llegar al navegador.

Las integraciones opcionales están documentadas en [.env.example](./.env.example).

## Verificación

```bash
npm run typecheck
npm run lint
npm audit
npm run build
```

La integración continua ejecuta esas comprobaciones en cada cambio a `main` y en cada pull request.

## Seguridad y datos

Antes de cerrar el acceso anónimo en Supabase, despliega una versión que use el cliente de servidor. Después aplica la migración `013_internal_read_access.sql` y verifica las rutas principales. No apliques la migración de forma aislada sobre una versión antigua, porque esa versión todavía puede depender de políticas públicas de lectura.

Consulta [SECURITY.md](./SECURITY.md) para el canal de reporte, la rotación de credenciales y las reglas de manejo de información.

## Datos de demostración

Los registros ficticios heredados fueron retirados del repositorio. Los archivos bajo `lib/mock-data/` conservan únicamente tipos y catálogos de interfaz mientras se completa la migración de nombres internos.
