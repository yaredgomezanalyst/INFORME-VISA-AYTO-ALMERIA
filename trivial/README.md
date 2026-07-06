
# Trivial Informe VISA · Ayuntamiento de Almería

Juego de preguntas tipo trivial basado en el **Informe VISA** del Ayuntamiento de
Almería (Edición 2026). Una forma lúdica de acercar a la ciudadanía los datos del
informe: demografía, organización municipal, presupuestos y Agenda Urbana 2030.

## Cómo se juega

1. Gira la ruleta: el azar decide la categoría de cada pregunta.
2. Consigue un **quesito** acertando 3 preguntas de una misma categoría.
   Cada quesito conseguido sale de la ruleta.
3. Con los 4 quesitos llegas a la **pregunta final**: eliges tú la categoría
   y, si aciertas, ganas la partida.
4. Las victorias se registran en el **salón de la fama**: gana quien complete
   la partida en menos preguntas.

## Categorías

| Categoría | Contenido |
|---|---|
| Retrato de la Ciudad | Demografía, territorio y economía local |
| Organización Municipal | Concejalías, Sector Público y servicios |
| Presupuestos | Ingresos, gastos, inversiones y deuda viva |
| Agenda Urbana 2030 | Proyectos que transforman la ciudad |

Banco de 100 preguntas (25 por categoría) con opciones barajadas en cada partida.

## Tecnología

- **Un único archivo HTML** con CSS y JavaScript vanilla, sin frameworks ni
  proceso de build. Funciona en cualquier hosting estático o incrustado en
  una web existente mediante `<iframe>`.
- **Ranking global** con [Supabase](https://supabase.com) (API REST), con
  respaldo automático en `localStorage` si no hay conexión.
- Tipografías: Bricolage Grotesque y Public Sans (Google Fonts), con
  alternativas del sistema si no hay red.
- Accesibilidad: foco de teclado visible y respeto a `prefers-reduced-motion`.

## Estructura del repositorio

```
index.html                            App completa (lógica, estilos y banco de preguntas)
Escudo-Almería-removebg-preview.png   Escudo (banner y favicon)
```

## Ejecutar en local

No necesita instalación: descarga ambos archivos en una misma carpeta y abre
`index.html` en el navegador.

## Configuración del ranking global

El ranking compartido usa una tabla `ranking` en Supabase. Para apuntar a otro
proyecto, edita estas constantes al inicio del bloque de ranking en `index.html`

SQL de creación de la tabla:

```sql
create table public.ranking (
  id bigint generated always as identity primary key,
  nombre text not null check (char_length(nombre) <= 20),
  preguntas int not null check (preguntas between 4 and 500),
  acierto_pct int not null check (acierto_pct between 0 and 100),
  fecha timestamptz not null default now()
);

alter table public.ranking enable row level security;
create policy "lectura publica" on public.ranking for select using (true);
create policy "insercion publica" on public.ranking for insert with check (true);
```

Si las constantes se dejan vacías, el juego funciona igualmente con ranking
local en cada navegador.

## Publicación

Pensado para GitHub Pages: **Settings → Pages → Deploy from a branch → main**.
También funciona en Netlify, Vercel o cualquier servidor estático.

## Créditos

Contenido basado en el Informe VISA del Ayuntamiento de Almería.
Edición 2026.
