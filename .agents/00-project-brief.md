# 00 — Brief projektu

> **TEMPLATKA.** Wypełniana w etapie 1 [bootstrapu](11-bootstrap.md) na podstawie
> [`intake/02-wireframe-input.md`](intake/02-wireframe-input.md) i
> [`intake/03-business-facts.md`](intake/03-business-facts.md).
> Dopóki jest niewypełniona, nie implementujemy sekcji.
>
> Zasada wypełniania: **każde zdanie tutaj to fakt od właściciela repo albo pytanie do niego.**
> Nic pomiędzy.

## Klient

- **Firma:** TODO(brief)
- **Branża i model:** TODO(brief) — co sprzedaje, komu, w jakim promieniu geograficznym
- **Od kiedy działa:** TODO(brief)
- **Skala:** TODO(brief) — ilu ludzi, ile lokalizacji, ilu klientów miesięcznie
- **Konkurencja, z którą klient się porównuje:** TODO(brief)
- **Co firma robi lepiej niż konkurencja (jej słowami):** TODO(brief)

### Czego marka nie sprzedaje

Lista tego, co bywa mylnie przypisywane tej branży, a tutaj nie obowiązuje. Chroni przed
przesunięciem strony w stronę cudzej kategorii.

- TODO(brief)

## Co sprzedajemy i za ile

| Usługa / produkt | Zakres | Cena od | Czas realizacji | Uwagi |
| ---------------- | ------ | ------- | --------------- | ----- |
| TODO(brief)      |        |         |                 |       |

Ceny trafiają do `src/data/` **jako liczby**, formatowane przez `formatPriceFrom()`.
Cena „od” bez informacji, od czego zależy, jest gorsza niż brak ceny.

## Grupy docelowe

Maksymalnie trzy. Każda z powodem, dla którego jest na stronie.

### A. TODO(brief) — segment podstawowy

- Kto to jest, w jednym zdaniu: TODO(brief)
- Czego szuka: TODO(brief)
- Czego się boi: TODO(brief)
- Co go przekonuje: TODO(brief)

### B. TODO(brief) — segment TODO

### C. TODO(brief) — segment TODO

## Problem klienta

Trzy do pięciu zdań: co realnie boli człowieka, który szuka tej usługi. To fundament copy —
dobra strona odpowiada na obawę, zanim ktoś zapyta.

TODO(brief)

## Cel strony

Jedno zdanie. Jeden cel. Nie „wizerunek i sprzedaż i rekrutacja”.

**TODO(brief)**

### Główny lejek

Kolejność sekcji ma odtwarzać drogę decyzyjną, nie kolejność ważności dla firmy.

```
TODO(brief), np.:
PROBLEM → RELEVANCE → TRUST → CAPABILITY → PROOF → CONTACT
```

Każda sekcja w tabeli zakresu deklaruje swoją funkcję w tym lejku. Sekcja bez funkcji wypada.

### CTA

| Rola      | Treść PL    | Gdzie występuje |
| --------- | ----------- | --------------- |
| Primary   | TODO(brief) |                 |
| Secondary | TODO(brief) |                 |

Brzmienia są zatwierdzone w [10-brand-strategy.md](10-brand-strategy.md#bank-haseł)
i nie wymyślamy własnych wariantów w komponentach.

### KPI

Jak mierzymy, czy strona działa. Bez tego „poprawa strony” jest kwestią gustu.

- TODO(brief) — np. liczba zgłoszeń z formularza / miesiąc, liczba kliknięć w `tel:`,
  udział ruchu z fraz lokalnych.

## Zakres

### Strona główna

| #   | Sekcja      | Funkcja w lejku | Priorytet | Blokada (brakujący fakt) |
| --- | ----------- | --------------- | --------- | ------------------------ |
| 01  | TODO(brief) |                 | P0        |                          |

Kolumna „Blokada” jest operacyjna: sekcja z niepustą blokadą nie wchodzi do kodu.

### Formularz

- **Cel:** TODO(brief) — co ma się stać po wysłaniu
- **Pola:** TODO(brief) — im mniej, tym więcej zgłoszeń; każde pole musi mieć powód
- **Dostarczanie:** e-mail przez dostawcę
  ([ADR-0007](decisions/0007-contact-delivery.md)); TODO(brief) adres odbiorcy
- **Co widzi użytkownik po wysłaniu:** TODO(brief) — kto się odezwie i w jakim czasie

### Podstrony

| Trasa       | Po co istnieje (intencja wyszukiwania / powód sprzedażowy) |
| ----------- | ---------------------------------------------------------- |
| TODO(brief) |                                                            |

Podstrona bez własnej intencji nie powstaje — [ADR-0006](decisions/0006-landing-plus-detail-pages.md).

## Poza zakresem

Wypisane wprost, żeby nie wracało w połowie projektu.

- TODO(brief) — np. blog, sklep, rezerwacja online, panel klienta, wielojęzyczność
  poza ustalonymi locale.

## Czego świadomie nie robimy

Decyzje jakościowe, nie budżetowe. Każda z powodem.

- TODO(brief) — np. karuzeli hero, wideo w tle, popupu z rabatem, chatu, licznika „X osób
  oglądało”, stockowych zdjęć uśmiechniętych ludzi w garniturach.

## Kryterium sukcesu

Jak poznamy, że strona jest dobra — w kategoriach obserwowalnych, nie „nowoczesna i responsywna”.

- TODO(brief)

## Czego brakuje — pytania do właściciela

Lista żywa. Każda pozycja blokuje konkretną sekcję i jest oznaczona `TODO(brief)` w kodzie.

| Czego brakuje | Co blokuje | Zadane kiedy |
| ------------- | ---------- | ------------ |
| TODO(brief)   |            |              |
