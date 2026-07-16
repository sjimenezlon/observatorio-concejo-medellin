# Seguridad y manejo responsable de información

Este repositorio no debe contener credenciales, exportaciones de bases de datos ni documentos internos. Los valores sensibles se configuran únicamente en el entorno de despliegue.

## Reportar un problema

No publiques vulnerabilidades, claves ni datos sensibles en un issue. Repórtalos de forma privada al equipo propietario del proyecto y describe:

- la ruta o componente afectado;
- el impacto posible;
- pasos mínimos para reproducirlo;
- cualquier evidencia sin incluir datos personales ni credenciales.

## Reglas de operación

- No registrar cuerpos de solicitudes, claves, cookies ni respuestas completas de la base de datos.
- Mantener `SUPABASE_SERVICE_ROLE_KEY`, `SITE_PASS` y `SITE_TOKEN` como variables de servidor.
- Rotar una credencial si aparece en un commit, captura, log o canal no autorizado.
- Revisar fuente, periodo, cobertura territorial y fecha de actualización antes de publicar una cifra.
- Tratar los datos de ejemplo como material de desarrollo; nunca presentarlos como información oficial.
- Desplegar desde una rama revisada y conservar una versión productiva anterior para reversión.

## Controles incluidos

- sesión firmada, `HttpOnly`, `Secure` y con vencimiento;
- bloqueo de rutas y API sin sesión válida;
- cabeceras de seguridad y contenido no indexable;
- acceso a Supabase solo desde el servidor;
- política de dependencias y análisis en integración continua.
