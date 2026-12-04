# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Oráculo de Ester": a study app for the 36-card Baralho Cigano (Lenormand), installable as a PWA. UI text, code comments and identifiers are in Brazilian Portuguese; keep new work consistent with that.

`README.md` is the untouched `create-next-app` boilerplate and does not describe this project.

## Commands

```bash
npm run dev        # dev server on http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint (whole project)
npx eslint app/page.tsx   # lint one file
npx tsc --noEmit   # type check
```

There is no test framework or test script.

## Architecture

Next.js 16 App Router, React 19, Tailwind CSS v4, Supabase. The `@/*` import alias maps to the repository root.

Data pages are async Server Components that query Supabase directly through the single anon-key client in `lib/supabase.ts`. There are no API routes, auth or write operations; the only client component is `app/error.tsx`.

Card routes validate `[id]` with `lerIdCarta` (`lib/cartas.ts`) and call `notFound()`; Supabase errors are thrown so `app/error.tsx` handles them.

Routes follow the study flow: `/` → `/cartas` (grid of cards) → `/cartas/[id]` (card detail) → `/cartas/[id]/combinacoes` (that card paired with each of the others).

`.env.local` must define `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

`/cartas` uses no request-time APIs, so Next prerenders it at build time: database changes to the card list need a rebuild to show up in production.

### Data model

The schema and content live only in Supabase; there are no migrations or generated types in the repo, so the queries are the only local record of the columns.

- `baralho_cigano`: one row per card, `id` 1–36. Columns used: `nome_carta`, `resumo`, `descricao_geral`, `amor`, `carreira`, `saude`, `conselho`, `tempo`, `tendencia`, `posicao_leitura`, `astrologia`, `planeta`, `naipe`. The detail page also reads `"tempo "` (trailing space) and `tendencias` as fallbacks for inconsistent column names; don't remove them without checking the table.
- `combinacoes`: keyed by `carta_1` and `carta_2` (both card ids). Text columns: `combinacao` (falls back to `descricao_geral`), `amor`, `financas`, `saude`, `familia`, `amizade`, `espiritualidade`. The second card is joined as `baralho_cigano!carta_2`.

Card art is not stored in the database: it is `public/cartas/{id}.png`, matched by id. The card count is `TOTAL_CARTAS` in `lib/cartas.ts`.

### Content formatting

`formatarConteudo` in `app/cartas/[id]/page.tsx` turns plain database text into HTML by matching a hardcoded list of subheadings ("30 dias", "Para Solteiros", "Passado:", …) and wrapping each in a styled `<strong>`, rendered with `dangerouslySetInnerHTML`. A new subheading in the content needs an entry in that list. Matching is case-insensitive and not anchored to line starts, and the database text is injected unescaped.

## Styling

Tailwind v4 is configured in CSS: there is no `tailwind.config`. The palette is declared in the `@theme` block of `app/globals.css` as `ester-dark`, `ester-gold`, `ester-blue-dark`, `ester-blue-light` and `ester-accent`. The home and list pages use these tokens, while the detail and combinations pages use the equivalent hex literals.

Fonts are Cinzel (titles) and Cormorant Garamond (body), loaded with `next/font` in `app/layout.tsx`. `globals.css` forces them with `!important` and uppercases all `h1`–`h4`.
