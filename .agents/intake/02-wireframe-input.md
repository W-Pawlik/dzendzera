# Wejście 2 — Wireframe i zakres

Wypełnia właściciel repo (po rozmowie z klientem). Na tej podstawie powstaje sekcja „Zakres”
w [00-project-brief.md](../00-project-brief.md), `src/data/navigation.ts` i `src/data/routes.ts`.

Wireframe może być rysunkiem, plikiem Figmy albo tą tabelą. Tabela jest minimum — bez niej nie ma
specyfikacji sekcji, a bez specyfikacji nie ma kodu.

## 1. Typ strony

- `landing` (jedna strona) / `landing + podstrony` / `multipager`
- Języki: np. `pl`, `pl + en`
- Domena docelowa:
- Gdzie hostowana:

## 2. Cel i lejek

- Jedyny cel strony (jedno zdanie):
- Co użytkownik ma zrobić (kliknąć telefon / wysłać formularz / przyjechać / napisać):
- Kolejność etapów lejka, np. `PROBLEM → TRUST → OFERTA → DOWÓD → KONTAKT`:

## 3. Sekcje strony głównej

Kolejność = kolejność na stronie. „Funkcja” to rola w lejku, nie nazwa graficzna.

| #   | Sekcja | Funkcja w lejku | Co musi zawierać | Skąd treść | P0/P1/P2 |
| --- | ------ | --------------- | ---------------- | ---------- | -------- |
| 01  |        |                 |                  |            |          |
| 02  |        |                 |                  |            |          |
| 03  |        |                 |                  |            |          |

Wskazówki:

- 8–14 sekcji to typowy zakres strony wizytówki. Powyżej 16 zwykle znaczy, że dwie sekcje robią
  to samo.
- Sekcja bez funkcji w lejku nie powstaje.
- Sekcja, która potrzebuje faktu, którego nie ma w [wejściu 3](03-business-facts.md), musi to mieć
  odnotowane — to ona zablokuje implementację.

## 4. Nawigacja

- Pozycje w menu (maks. 4–5):
- Czy CTA jest w navbarze? Jakie:
- Co jest w stopce (kolumny):
- Czy potrzebna jest podstrona prawna (polityka prywatności, regulamin)? `tak` / `nie`

## 5. Podstrony

| Trasa (slug) | Po co istnieje (intencja wyszukiwania / powód sprzedażowy) | Sekcje |
| ------------ | ---------------------------------------------------------- | ------ |
|              |                                                            |        |

Slug bez ogonków, ten sam dla wszystkich locale. Podstrona bez własnej intencji nie powstaje.

## 6. Formularz

- Cel: co ma się stać po wysłaniu
- Pola (i **dlaczego** każde jest potrzebne):
- Pola opcjonalne:
- Czy potrzebny wybór z listy (usługa, temat, oddział):
- Gdzie mają trafiać zgłoszenia (adres e-mail):
- Kto odpowiada i w jakim czasie (to idzie do komunikatu sukcesu):
- Zgoda RODO — treść klauzuli:

## 7. Integracje i osadzenia

Każda pozycja `tak` to zwykle ciasteczka, a więc banner zgody i ADR.

- Mapa: `tak` / `nie` — jaka
- Analityka: `tak` / `nie` — jaka
- Chat / messenger: `tak` / `nie`
- Rezerwacja online / kalendarz: `tak` / `nie`
- Opinie z zewnętrznego profilu (widget): `tak` / `nie`
- Newsletter: `tak` / `nie`

## 8. Poza zakresem

Wypisz wprost, żeby nie wracało w połowie projektu (blog, sklep, panel klienta, wielojęzyczność,
CMS, wersje regionalne):

## 9. Referencje layoutu

- Strony, których **układ** (nie kolory) jest bliski oczekiwaniom:
- Co konkretnie z nich bierzemy:
