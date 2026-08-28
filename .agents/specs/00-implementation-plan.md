# 00 — Plan implementacji

Szkielet planu z templatki. Uzupełniany w etapie 1 [bootstrapu](../11-bootstrap.md) i od tej pory
prowadzony jako **żywy status projektu**: to tutaj patrzy się na pytanie „co dalej” i „co blokuje”.

Konwencja: `⬜ do zrobienia` · `🟡 w toku` · `✅ gotowe` · `⛔ zablokowane (czym)`.

## Etap 0 — Szkielet techniczny ✅ (z templatki)

Tooling, bramka jakości `pnpm check`, CI, i18n, SEO (metadane, robots, sitemap, manifest),
formularz z Server Action, primitives UI i motion, strona `/system`, przygotowanie zdjęć.

## Etap 1 — Brief i strategia marki 🟡

- [x] `intake/01-branding-input.md` — branding z dostarczonego brand briefu
- [x] `intake/02-wireframe-input.md` — zakres strony i podstron
- [ ] `intake/03-business-facts.md` — prawdziwe dane firmy
- [x] `00-project-brief.md` — klient, oferta, grupy, lejek; KPI i fakty operacyjne nadal TODO(brief)
- [x] `10-brand-strategy.md` — pozycjonowanie, poziom, ton, bank haseł
- [ ] `src/data/site.ts` — prawdziwe NAP, godziny, social
- [ ] Akceptacja kompletnego briefu przez właściciela repo

**Blokuje wszystko poniżej.**

## Etap 2 — Branding i tokeny 🟡

- [x] `01-brand-and-design.md` — kierunek strategiczny i guardraile wizualne
- [x] `src/styles/theme.css` — wszystkie `TODO(brand)` zastąpione
- [x] Fonty podłączone przez `next/font`, subset `latin-ext`
- [x] `cn.ts` zweryfikowany, testy przechodzą
- [x] Kolory motywu w layoucie i w manifeście zgodne z `--color-canvas`
- [ ] `/system` — kontrast AA dla wszystkich par do czytania
- [x] ADR „Wartości brandowe w tokenach” zapisany

## Etap 3 — Nawigacja i szkielet strony ⬜

- [x] `SECTION_IDS` z wireframe'u
- [x] `ROUTES` i `INDEXABLE_ROUTES`
- [x] Navbar, footer, menu mobilne, przełącznik języka
- [x] Metadane per trasa, bez duplikatów `title`

## Etap 4 — Sekcje strony głównej ⬜

Tabela prowadzona równolegle z tabelą sekcji w briefie.

| #   | Sekcja             | Spec | Implementacja | Blokada          |
| --- | ------------------ | ---- | ------------- | ---------------- |
| 01  | Homepage DŻENDŻERA | ✅   | ✅ P0/P1      | GSAP motion pass |

## Etap 5 — Podstrony ⬜

| Trasa | Spec | Implementacja | Blokada |
| ----- | ---- | ------------- | ------- |
|       | ⬜   | ⬜            |         |

## Etap 6 — Motion pass ⬜

- [ ] Reveal-e rozłożone zgodnie z budżetem ze specyfikacji
- [ ] Jeden moment scrollowy (jeżeli w zakresie)
- [ ] Interakcje hover na desktopie, bramkowane wskaźnikiem
- [ ] Ścieżka reduced motion sprawdzona na całej stronie

## Etap 7 — SEO i dane strukturalne ⬜

- [ ] JSON-LD (po wprowadzeniu prawdziwych danych)
- [ ] FAQ
- [ ] Obraz OG 1200 × 630
- [ ] `lastModified` w sitemapie tam, gdzie znamy prawdziwą datę

## Etap 8 — Uruchomienie ⬜

- [ ] Dostawca e-mail podłączony i przetestowany
- [ ] Polityka prywatności i zgoda na ciasteczka (jeżeli są osadzenia)
- [ ] Zdjęcia finalne, logo finalne
- [ ] [checklists/launch.md](../checklists/launch.md) odhaczona w całości

## Blokady

Lista żywa. Każda pozycja z właścicielem i datą zgłoszenia.

| Co blokuje | Co jest zablokowane | Zgłoszone | Właściciel |
| ---------- | ------------------- | --------- | ---------- |
|            |                     |           |            |
