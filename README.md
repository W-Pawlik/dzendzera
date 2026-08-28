# DŻENDŻERA — strona fotografa (Next.js 16)

Serwis marki fotografa Macieja Dżendżery: **SPORT • MOTORSPORT • WILDLIFE**. Głównym celem
strony jest pozyskiwanie jakościowych zapytań o fotografowanie sportu i motorsportu.

Repozytorium powstało na bazie templatki stron wizytówkowych i zawiera:

- **system instrukcji AI** (`.agents/`) — kontrakt: architektura, praktyki kodowania, system
  animacji, testy, dostępność, SEO, definicja ukończenia zadania,
- **strukturę katalogów** i działający szkielet techniczny (i18n, SEO, formularz, primitives,
  strona `/system`),
- **zasady repo** — bramka jakości `pnpm check`, CI, konwencje commitów, ADR-y,
- **formularze wejściowe** (`.agents/intake/`) do wypełnienia przez klienta: branding,
  wireframe, treść i fakty o firmie.

Strategia marki jest zapisana w [`.agents/10-brand-strategy.md`](.agents/10-brand-strategy.md),
a kierunek wizualny w [`.agents/01-brand-and-design.md`](.agents/01-brand-and-design.md).
Wartości HEX, fonty i zasady layoutu są wdrożone w `src/styles/theme.css` oraz w ładowaniu
`next/font`; decyzję zamyka [ADR-0010](.agents/decisions/0010-brand-values-in-tokens.md). Finalne
logo i część danych biznesowych nadal są oznaczone jako `TODO(brand)` lub `TODO(brief)`, ponieważ
dokument źródłowy ich nie zawiera.

## Jak zacząć nowy projekt

```bash
# 1. Skopiuj templatkę do nowego katalogu (bez .git)
cp -r website-template/. moj-nowy-projekt   # PowerShell: Copy-Item -Recurse
cd moj-nowy-projekt
rm -rf .git && git init

# 2. Zainstaluj zależności
pnpm install

# 3. Środowisko
cp .env.example .env.local

# 4. Sprawdź, że szkielet jest zielony
pnpm check
pnpm dev        # → http://localhost:3000  (przekierowuje na /pl)
```

Przed implementacją agent musi przeczytać [`.agents/README.md`](.agents/README.md) oraz wykonać
procedurę z [`.agents/11-bootstrap.md`](.agents/11-bootstrap.md). Do tego potrzebne są trzy dokumenty
wejściowe — szablony leżą w [`.agents/intake/`](.agents/intake/README.md):

| Dokument                | Co zawiera                                      |
| ----------------------- | ----------------------------------------------- |
| `01-branding-input.md`  | logo, kolory, typografia, ton, fotografia       |
| `02-wireframe-input.md` | lista sekcji, kolejność, podstrony, CTA         |
| `03-business-facts.md`  | NAP, godziny, ceny, usługi, opinie, dane prawne |

Branding został już zarchiwizowany w `.agents/intake/01-branding-input.md`, a strategia i
kierunek są częściowo przeniesione do dokumentacji projektu. Nadal trzeba uzupełnić wireframe,
fakty o firmie, tokeny, fonty i ADR warstwy wizualnej, a dopiero potem specyfikować i implementować sekcje.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript (strict+) · Tailwind CSS 4 · Motion · GSAP ·
Zod · Vitest + Testing Library. Scroll natywny, bez smooth-scrolla.

Stack jest zamknięty — nowa zależność wymaga ADR-a
([`.agents/decisions/`](.agents/decisions/README.md)).

## Co jest w środku

```
.agents/            system instrukcji AI: kontrakt projektu, checklisty, ADR-y, specyfikacje
.agents/intake/     szablony dokumentów wejściowych od klienta
.claude/            uprawnienia narzędziowe dla Claude Code
.github/workflows/  CI: pnpm check + pnpm build
scripts/            jednorazowe przygotowanie zdjęć (sharp) + generator blur placeholderów
src/app/            routing pod [locale], robots, sitemap, manifest, /system
src/components/     layout, sections, ui (primitives), motion, form
src/data/           liczby, slugi, trasy, fakty o firmie — bez tekstów
src/i18n/           locale config, słowniki, dostęp serwerowy
src/lib/            motion (tokeny, warianty, lazy GSAP), seo, utils, validation, styles
src/server/         Server Action formularza i warstwa dostarczania
src/styles/         globals, theme (tokeny), base, utilities
```

## Bramka jakości

```bash
pnpm check   # format:check → lint → typecheck → test
pnpm build   # wymaga NEXT_PUBLIC_SITE_URL w produkcji
```

Zadanie nie jest skończone, dopóki `pnpm check` nie przechodzi — pełna definicja ukończenia
w [`.agents/07-quality-and-workflow.md`](.agents/07-quality-and-workflow.md).

## Utrzymanie templatki

Zmianę, która dotyczy **każdego** projektu wizytówkowego (reguła architektury, nowa reguła
lintu, poprawka w primitives), wprowadzasz tutaj, a nie w kopii. Zmianę specyficzną dla
klienta — nigdy tutaj.
