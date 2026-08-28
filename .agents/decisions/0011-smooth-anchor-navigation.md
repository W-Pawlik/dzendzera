# ADR-0011 — Płynne przejście po kliknięciu w kotwicę

- **Status:** Accepted
- **Data:** 2026-08-28
- **Supersedes:** część konsekwencji ADR-0004 dotycząca natychmiastowego przejścia po kliknięciu kotwicy

## Kontekst

Strona zachowuje natywny scroll dla kółka myszy, trackpada i gestów dotykowych. CTA prowadzące do
sekcji kontaktu lub portfolio powinny jednak dawać użytkownikowi czytelne, płynne przejście zamiast
bezpośredniego skoku.

## Decyzja

1. Kliknięcie lokalnej kotwicy jest obsługiwane przez mały komponent kliencki korzystający z
   `Element.scrollIntoView({ behavior: 'smooth' })`.
2. Link zachowuje zwykłe `href`, więc działa także bez JavaScriptu i pozostaje dostępny dla
   klawiatury oraz czytników.
3. Kliknięcia z modyfikatorami, linki do innych tras i interakcje scrolla nie są przechwytywane.
4. Przy `prefers-reduced-motion: reduce` przejście jest natychmiastowe.
