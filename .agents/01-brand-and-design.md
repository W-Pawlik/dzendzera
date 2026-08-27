# 01 — Marka i kierunek wizualny

> **TEMPLATKA.** Wypełniana w etapie 2 [bootstrapu](11-bootstrap.md) na podstawie
> [`intake/01-branding-input.md`](intake/01-branding-input.md).
> Wartości wpisane tutaj muszą mieć odpowiednik w tokenach (`src/styles/theme.css`) —
> dokument i kod nie mogą mówić dwóch różnych rzeczy.
>
> Reguły opisane bez `TODO` obowiązują w każdym projekcie z tej templatki i nie są kwestią gustu.

## Kierunek

- **Nazwa kierunku:** TODO(brand) — dwa słowa, którymi da się rozstrzygnąć spór o detal
- **W jednym zdaniu:** TODO(brand)
- **Mantra projektowa:** TODO(brand) — krótka fraza, którą powtarzasz przy każdej decyzji
- **Referencje:** TODO(brand) — 2–4 strony/marki i **co konkretnie** z nich bierzemy
  (nie „podoba mi się”)

### Antywzorzec — ustalony

Wypisz wprost, jak strona **nie** może wyglądać. Antywzorzec chroni skuteczniej niż inspiracja.

- TODO(brand)

## Element charakterystyczny

Jedna rzecz, po której poznaje się tę stronę: motyw graficzny, sposób prowadzenia linii,
kadrowanie, traktowanie numeracji. **Jeden**, powtarzany konsekwentnie.

- **Co to jest:** TODO(brand)
- **Gdzie występuje:** TODO(brand)
- **Gdzie nie występuje:** TODO(brand)

Bez takiego elementu strona jest poprawna i anonimowa. Z trzema takimi elementami jest bałaganem.

## Logo

- **Stan:** TODO(brand) — dostarczone / brak / do przerysowania
- **Warianty i pliki:** TODO(brand)
- **Pole ochronne i minimalny rozmiar:** TODO(brand)
- **Na jakich tłach wolno go użyć:** TODO(brand)

Brak logo nie blokuje projektu: robimy **lockup typograficzny** z wybranego kroju i oznaczamy
`TODO(brand)`. Nie rysujemy klientowi logo z symbolem branżowym na zapas.

Zakazane zawsze: rozciąganie, obracanie, cienie, gradienty na znaku, obrys, zmiana proporcji
lockupu, umieszczanie na niespokojnym zdjęciu bez podkładu.

## Motyw

- **Baza:** TODO(brand) — jasna / ciemna
- **Przełamanie tonalne:** TODO(brand) — które sekcje idą na odwrotny ton i jaki procent strony
  to obejmuje

Reguła niezależna od marki: jeżeli cała strona jest jednotonalna, przełamanie tonalne jest jednym
z najtańszych sposobów na rytm. Jeżeli przełamań jest pięć, żadne nie działa.

## Kolor

- **Baza / powierzchnie:** TODO(brand)
- **Tekst:** TODO(brand)
- **Akcent:** TODO(brand)
- **Kolor błędu:** TODO(brand) — funkcjonalny, świadomie poza paletą marki; błąd formularza nie
  może czytać się jak CTA

Uzasadnij akcent jednym zdaniem: dlaczego ten, a nie kolor-kliszę tej branży. TODO(brand)

### Reguła akcentu

- Maksymalnie **jeden** mocny element akcentowy w jednym widoku (plus CTA w navbarze).
- Akcent zawsze coś **znaczy**: akcja, stan, jedna liczba, która ma zostać w pamięci.
- Akcent nie jest tłem dużych obszarów i nie służy do „ożywienia” sekcji.
- Tekst na akcencie wyłącznie w kolorze przeznaczonym na kontrast (`accent-contrast`).

Wszystkie pary koloru muszą przechodzić AA — sprawdzasz to na `/system`, gdzie kontrast jest
**liczony z tokenów**, a nie deklarowany.

## Typografia

- **Display:** TODO(brand) — krój, waga, kiedy
- **Tekst:** TODO(brand)
- **Utility (etykiety, numeracja, metadane):** TODO(brand)
- **Skąd fonty:** TODO(brand) — `next/font/google` albo pliki lokalne; subset `latin-ext`
  jest obowiązkowy dla polskich znaków

Reguły niezależne od marki:

- Maksymalnie **dwie** rodziny kroju, trzecia tylko jako mono/utility.
- Nic, co ma być czytane, nie schodzi poniżej 15 px.
- Mono nigdy dla prozy — wyłącznie etykiety, numeracja, dane techniczne.
- Nagłówki wieloliniowe łamiemy **jawnie** (tablica linii do `Headline` / `TextReveal`).
  Łamanie linii to decyzja projektowa, nie efekt szerokości okna.
- Skala display ma mieć wyraźnie **różne** stopnie. Jeżeli każdy duży nagłówek jest tego samego
  rozmiaru, żaden nie ma wagi.

## Layout

- **Siatka:** TODO(brand) — np. 12 kolumn, szerokość shell, gutter
- **Rytm pionowy:** TODO(brand) — przeplatane odstępy sekcji, nie jedna wartość wszędzie
- **Kompozycje sekcji:** TODO(brand) — jakie warianty są w użyciu

Reguły niezależne od marki:

- Trzy sekcje z rzędu o tej samej kompozycji zamieniają stronę w szablon. Łam rytm celowo.
- **Nie wszystko jest kartą.** Karta jest uzasadniona, gdy elementy są równorzędne i wymienne.
  Lista, wiersz, tabela i pełna szerokość są równie dobrymi narzędziami.
- Tekst akapitowy zawsze ograniczony do `max-w-measure`.
- Pełna szerokość (`bleed`) jest decyzją, nie domyślnym stanem media.

## Fotografia — połowa efektu wizualnego

Strona wizytówka stoi zdjęciami. Najlepszy design system nie ratuje złych zdjęć.

### Zakazane typy zdjęć

Niezależnie od branży:

- stockowe uściski dłoni, ludzie w garniturach przy laptopie, sztuczne uśmiechy do kamery,
- zdjęcia z widocznym watermarkiem albo w niskiej rozdzielczości,
- kolaże, ramki, zdjęcia z tekstem wypalonym w pliku,
- zdjęcia z chaotycznym tłem tam, gdzie ma iść tekst.

### Co ma być na zdjęciach

TODO(brand) — lista tematów wynikająca z filarów marki, nie z dostępności plików.

### Hero

- **Kadr:** TODO(brand)
- **Miejsce na tekst:** TODO(brand) — obszar, w którym zdjęcie musi być spokojne
- Hero jest LCP strony: `priority`, zarezerwowane wymiary, sensowny `alt`.

### Światło i grading — jeden język

Jedno zdjęcie w innej temperaturze barwowej psuje spójność bardziej niż brak zdjęcia.

- **Temperatura:** TODO(brand)
- **Kontrast i nasycenie:** TODO(brand)
- **Czego nie robimy:** filtrów à la aplikacja mobilna, mocnych winiet, HDR-owych obwódek.

### Kompozycja i formaty

- Ustal 2–3 proporcje kadru i trzymaj się ich (np. 3:2, 4:5, 1:1). TODO(brand)
- Każdy kadr ma docelową szerokość w `TARGETS` w `scripts/prepare-images.mjs`.

### Shot list do sesji

Tabela do przekazania fotografowi. To jest realny produkt tego dokumentu.

| #   | Ujęcie      | Proporcja | Gdzie na stronie | Uwagi |
| --- | ----------- | --------- | ---------------- | ----- |
| 01  | TODO(brand) |           |                  |       |

## Ikony

- **Źródło / styl:** TODO(brand)
- Jedna rodzina, jedna grubość linii, jeden rozmiar siatki. Ikona nigdy nie jest jedynym nośnikiem
  informacji.
- Nie mieszamy ikon liniowych z wypełnionymi w jednym widoku.

## Mobile

Mobile jest **uproszczeniem**, nie pomniejszeniem desktopu.

- Co się upraszcza: TODO(brand)
- Reguły niezależne od marki: żadna informacja nie jest dostępna wyłącznie przez hover, CTA ma
  minimum 44 px wysokości, telefon jest najważniejszym CTA na małym ekranie, ciężkie efekty
  scrollowe są wyłączone.
