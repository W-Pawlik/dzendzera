# ADR-0012 — Polski jako język główny i lokalizowane adresy

- **Status:** Accepted
- **Data:** 2026-09-01
- **Supersedes:** ADR-0003

## Decyzja

Wejście bez prefiksu języka zawsze kieruje do polskiej wersji (/pl). Angielska wersja jest wybierana
jawnie przez przełącznik języka (/en). Jeżeli w przyszłości powstaną indeksowane podstrony, ich slugi
mogą być lokalizowane osobno dla PL i EN. Kotwice sekcji pozostają techniczne i wspólne.

## Konsekwencje

Polski użytkownik nie trafia przypadkiem na angielską ofertę, a URL-e mogą odpowiadać językowi treści.
Elementy canonical, hreflang i sitemap muszą wskazywać właściwe warianty każdej strony.
System pozostaje trasą techniczną i nie jest indeksowany.
