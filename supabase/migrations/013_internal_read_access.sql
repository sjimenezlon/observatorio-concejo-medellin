-- This application uses a server-side access gate and the service-role client.
-- Anonymous browser clients must not be able to bypass that gate by querying
-- Supabase directly with the public anon key.

DROP POLICY IF EXISTS "Public read territorios" ON territorios;
DROP POLICY IF EXISTS "Public read lineas_tematicas" ON lineas_tematicas;
DROP POLICY IF EXISTS "Public read fuentes_datos" ON fuentes_datos;
DROP POLICY IF EXISTS "Public read comisiones" ON comisiones;
DROP POLICY IF EXISTS "Public read tags" ON tags;
DROP POLICY IF EXISTS "Public read categorias_indicador" ON categorias_indicador;
DROP POLICY IF EXISTS "Public read indicadores" ON indicadores;
DROP POLICY IF EXISTS "Public read datos_indicador" ON datos_indicador;
DROP POLICY IF EXISTS "Public read autores_iniciativa" ON autores_iniciativa;
DROP POLICY IF EXISTS "Public read iniciativas" ON iniciativas;
DROP POLICY IF EXISTS "Public read iniciativas_autores" ON iniciativas_autores;
DROP POLICY IF EXISTS "Public read productos" ON productos;
DROP POLICY IF EXISTS "Public read productos_visualizaciones" ON productos_visualizaciones;
DROP POLICY IF EXISTS "Public read aliados" ON aliados;
DROP POLICY IF EXISTS "Public read alertas" ON alertas;
DROP POLICY IF EXISTS "Public read documentos_embeddings" ON documentos_embeddings;

REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon;
REVOKE EXECUTE ON FUNCTION is_admin() FROM anon;
