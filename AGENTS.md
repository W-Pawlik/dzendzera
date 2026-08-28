<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# DŻENDŻERA — strona fotografa sportu, motorsportu i dzikiej natury

DŻENDŻERA to marka fotografa Macieja Dżendżery, tworzącego dynamiczne, autentyczne obrazy o
jakości editorialowej i komercyjnej. Strona jest dla organizatorów, zespołów, sportowców,
kierowców, sponsorów i marek; jej jedynym celem jest pozyskiwanie jakościowych zapytań o
fotografowanie sportu i motorsportu, przy jednoczesnym budowaniu autorytetu przez portfolio
wildlife.

Poziom marki: **premium specialist / upper-middle professional**. Idea marki: **INSTINCT IN MOTION.**

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · GSAP · Zod · Vitest.
Scroll natywny, bez biblioteki smooth-scroll ([ADR-0004](.agents/decisions/0004-native-scroll.md)).

## Zacznij tutaj

**Przed jakąkolwiek zmianą przeczytaj [`.agents/README.md`](.agents/README.md).**

Ten katalog jest kontraktem projektu: opisuje markę, system stylów, architekturę, praktyki
kodowania, system animacji, podejście do testów i definicję ukończenia zadania.
Nie improwizuj wokół niego.

Minimum na start:

| Zadanie                     | Przeczytaj                                                                                                         |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Start nowego projektu       | [`11-bootstrap.md`](.agents/11-bootstrap.md)                                                                       |
| Cokolwiek                   | [`.agents/README.md`](.agents/README.md), [`00-project-brief.md`](.agents/00-project-brief.md)                     |
| Marka, copy, pozycjonowanie | [`10-brand-strategy.md`](.agents/10-brand-strategy.md), [`09-content-and-copy.md`](.agents/09-content-and-copy.md) |
| Styl, layout, typografia    | [`01-brand-and-design.md`](.agents/01-brand-and-design.md), [`02-design-system.md`](.agents/02-design-system.md)   |
| Nowy plik, nowa sekcja      | [`03-architecture.md`](.agents/03-architecture.md), [`04-coding-standards.md`](.agents/04-coding-standards.md)     |
| Nowa podstrona              | [`checklists/new-route.md`](.agents/checklists/new-route.md)                                                       |
| Animacja                    | [`05-animation-system.md`](.agents/05-animation-system.md)                                                         |
| Testy                       | [`06-testing.md`](.agents/06-testing.md)                                                                           |
| Domknięcie zadania          | [`07-quality-and-workflow.md`](.agents/07-quality-and-workflow.md)                                                 |
| Przed publikacją            | [`checklists/launch.md`](.agents/checklists/launch.md)                                                             |

## Stan projektu

Strategia marki i podstawowy kierunek komunikacji zostały przeniesione z dostarczonego brand
briefu do `.agents/10-brand-strategy.md`; kierunek wizualny zapisano w
`.agents/01-brand-and-design.md`. Brief projektu jest częściowo wypełniony.

W trakcie: zebranie wireframe'u, prawdziwych danych firmy, finalnych zdjęć, logo, fontów i
wartości kolorów. Publikację blokują brak potwierdzonych danych operacyjnych, praw do portfolio,
odbiorcy formularza, języka strony oraz finalnych decyzji wizualnych. Nie implementujemy sekcji
bez specyfikacji w `.agents/specs/`.

Aktualny plan i status: [`.agents/specs/00-implementation-plan.md`](.agents/specs/00-implementation-plan.md).

## Twarde zasady

1. `pnpm check` musi przechodzić. Bez tego zadanie nie jest skończone.
2. Stack jest zamknięty. Nowa zależność wymaga ADR w `.agents/decisions/`.
3. Domyślnie Server Component. `'use client'` tylko na wyspie, która naprawdę reaguje.
4. Zero surowych wartości wizualnych w komponentach — wyłącznie tokeny z `src/styles/theme.css`.
5. Zero tekstu widocznego dla użytkownika w komponentach — wyłącznie słowniki `src/i18n/dictionaries/`.
6. Każda animacja ma ścieżkę `prefers-reduced-motion`.
7. Brak plików barrel. Import przez alias `@/*`.
8. Sekcja nie wchodzi do kodu bez specyfikacji w `.agents/specs/`.
9. **Nie wymyślamy faktów o firmie** — adresu, ceny, terminu, gwarancji, opinii, certyfikatu.
   Brak danych → pytanie do właściciela repo i `TODO(brief)`.
10. **Nie przesuwamy marki** poza to, co ustalono w `10-brand-strategy.md`. Hasła i CTA pochodzą
    z banku haseł, nie z improwizacji.

## Polecenia

```bash
pnpm dev            # serwer developerski
pnpm build          # build produkcyjny
pnpm check          # format + lint + typy + testy
pnpm test:watch     # testy w trybie watch
pnpm test:coverage  # pokrycie z progami
pnpm images:prepare # jednorazowe przygotowanie zdjęć (sharp)
```

## Język

Kod, nazwy, komentarze i commity — angielski.
Dokumentacja w `.agents/` — polski. Treść widoczna dla użytkownika — słowniki w `src/i18n/dictionaries/`.
