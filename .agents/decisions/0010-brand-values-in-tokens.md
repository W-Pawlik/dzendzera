# ADR-0010 — Wartości marki w tokenach

- **Status:** Accepted
- **Data:** 2026-08-28

## Kontekst

Dokument `design-system.md` ustala kierunek FIELD / FRAME / MOTION dla marki DŻENDŻERA:
fotografia ma być głównym interfejsem, a warstwa UI ma pozostać cicha, precyzyjna i
redakcyjna. Szkielet projektu wymaga jednego źródła prawdy dla kolorów, typografii, layoutu,
geometrii i motion.

## Decyzja

- Kolory marki trafiają do `src/styles/theme.css` jako tokeny semantyczne: ciemny canvas,
  kość tekstu, ochrowy akcent `#C98B3C`, jaśniejszy hover `#E0A452` i jasny interludium
  `#E9E4D8`.
- `Anybody Variable` jest fontem display, `IBM Plex Sans` fontem tekstu i UI, a
  `IBM Plex Mono` fontem metadanych i indeksów. Fonty są ładowane przez `next/font` z
  `latin-ext`; oś `wdth` Anybody pozostaje subtelnym detalem typograficznym.
- Układ używa tokenów dla canvasu do 1760 px, gutterów, siatki 12/8/4 kolumn i rytmu
  sekcji. Promienie wynoszą 0–2 px, a hierarchia nie używa box-shadow.
- Ruch korzysta z natywnego scrolla, easingów i tokenów czasu zsynchronizowanych między
  CSS i TypeScriptem. Nie dodajemy Lenis; pinning, scrub, parallax i zmianę `wdth`
  wyłączamy przy `prefers-reduced-motion`.
- Akcent służy do małych punktów uwagi, stanów i interakcji; nie tworzy gradientów, glow,
  złotych ramek ani dużych powierzchni.

## Konsekwencje

Komponenty konsumują role z tokenów zamiast literalnych wartości, a `/system` jest miejscem
kontroli palety, typografii, kontrastu, prymitywów i motion. Fotografie mogą być full-bleed,
ale UI nie może konkurować z obrazem. Brak finalnego logo i brakujące fakty biznesowe nadal
blokują publikację; placeholder ikony nie jest decyzją o logo.

`content-tertiary` i `content-ghost` są przeznaczone odpowiednio dla metadanych i dekoracji;
nie wolno używać ich jako domyślnego tekstu akapitowego. Kolor `danger` jest funkcjonalnym
stanem poza paletą marki, aby komunikaty błędów nie wyglądały jak CTA.

## Rozważone alternatywy

- Czerń i złoto jako dominująca paleta — odrzucone, bo przesuwa markę w stronę luksusu i
  dekoracyjności zamiast dokumentalnej precyzji.
- Font szeryfowy lub agresywny display — odrzucone na rzecz zmiennego, zwartego Anybody.
- Lenis i stały smooth-scroll — odrzucone zgodnie z ADR-0004; natywny scroll jest prostszy,
  dostępniejszy i zgodny z wymaganiami reduced motion.
- Uniwersalny masonry grid — odrzucony; układy galerii dobieramy do narracji materiału.
