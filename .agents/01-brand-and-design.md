# 01 — Marka i kierunek wizualny

> **Status:** kierunek Art Direction i wartości systemu są ustalone na podstawie
> `design-system.md`. Pliki finalnego logo oraz assety fotograficzne nadal wymagają dostarczenia.
>
> Wartości wpisane tutaj muszą mieć odpowiednik w tokenach (`src/styles/theme.css`) przed
> implementacją sekcji. Dokument i kod nie mogą mówić dwóch różnych rzeczy.

## Kierunek

- **Nazwa kierunku:** FIELD / FRAME / MOTION
- **W jednym zdaniu:** Interaktywny editorial / moving contact sheet, w którym fotografia prowadzi narrację, a branding porządkuje kadr, rytm i kontekst.
- **Mantra projektowa:** Fotografia jest bohaterem. Branding ma ją kadrować, a nie konkurować z nią.
- **Referencje:** Przesłane przykłady typografii są punktem odniesienia do odejścia od neutralnego neo-grotesku; nie kopiujemy ich automatycznie. Konkretne strony referencyjne: BRAK.

### Antywzorzec — ustalony

- black & gold luxury z metalicznymi gradientami, obrysami i ornamentami;
- sygnet aparatu lub obiektywu jako główny symbol;
- wedding-style serif i złote ozdobniki;
- agresywny racing design: czerwień, skosy, karbon i dekoracyjna prędkość;
- generyczny landing page z identycznymi kartami, fikcyjnym social proofem i samymi best shots;
- zdjęcia lub copy, które robią z DŻENDŻERY fotografa „od wszystkiego”.

## Element charakterystyczny

Jedna rzecz, po której poznaje się tę stronę: motyw graficzny, sposób prowadzenia linii,
kadrowanie i traktowanie etykiet. **Jeden**, powtarzany konsekwentnie.

- **Co to jest:** `FOCUS POINT` — kropka wyprowadzona z kropki nad literą „Ż”
- **Gdzie występuje:** aktywny punkt przy etykiecie sekcji, marker kategorii, drobny hover, wskaźnik aktywnego slajdu, początek image revealu oraz detal loadera/transition
- **Gdzie nie występuje:** jako celownik, autofocus reticle, ikona aparatu, ozdobnik tła ani dominujący element obok zdjęcia

Nie dodajemy wielu równorzędnych motywów. Linia, etykiety i kadrowanie są narzędziami porządkowania
obrazu, nie dekoracją samą w sobie.

## Logo

- **Stan:** BRAK finalnych plików logo i księgi znaku w dostarczonym materiale
- **Warianty i pliki:** primary `DŻENDŻERA`; secondary `DŻ` planowane dla favicon/menu/transition; finalne pliki TODO(brand), tymczasowo lockup typograficzny
- **Pole ochronne i minimalny rozmiar:** TODO(brand) — po dostarczeniu finalnego znaku
- **Na jakich tłach wolno go użyć:** lockup typograficzny na spokojnym tle `canvas` albo `canvas-invert`; nie kładziemy go na niespokojnym zdjęciu bez podkładu

Brak logo nie blokuje kierunku. Nie projektujemy na zapas sygnetu aparatu ani obiektywu.
Zakazane zawsze: rozciąganie, obracanie, cienie, gradienty na znaku, obrys i zmiana proporcji lockupu.

## Motyw

- **Baza:** ciemna — `#090A09` near-black
- **Przełamanie tonalne:** maksymalnie 1–2 jasne sekcje paper / sand (`#E9E4D8`) oraz zmiana gęstości obrazu; przełamanie ma budować rytm, nie tworzyć drugą równorzędną markę

Nie używamy ciemnego tła jako dekoracyjnej kliszy w każdej sekcji. Fotografia ma mieć przestrzeń,
kontrast i własną kolorystykę.

## Kolor

- **Baza / powierzchnie:** `#090A09`, `#10120F`, `#161814`, `#1D201B`
- **Tekst:** `#F1EEE6` / `#B6B2A9`; na jasnej sekcji `#121411` / `#66675F`
- **Akcent:** `#C98B3C`, hover `#E0A452`, subtelny stan `#6F4A20`
- **Kolor błędu:** `#B3261E` — funkcjonalny kolor spoza palety, nie CTA

Akcent jest ciepłym sygnałem wyprowadzonym ze światła obecnego w fotografii, a nie kliszą
metalicznego złota z kategorii luksusowej.

### Reguła akcentu

- Maksymalnie jeden mocny element akcentowy w jednym widoku (plus CTA w navbarze).
- Amber / ochre nie jest tłem dużych obszarów ani „ożywieniem” sekcji.
- Nie stosujemy metalicznego efektu, złotego gradientu ani ornamentu premium.
- Accent zajmuje maksymalnie 3–5% odczucia kolorystycznego strony; 70–80% dostarczają fotografie.
- Nie stosujemy metalicznego złota, gradientów, glow ani złotych ramek zdjęć.

Wszystkie pary koloru muszą przechodzić AA — sprawdzamy je na `/system` po wpisaniu tokenów.

## Typografia

- **Display:** `Anybody Variable`, wagi 600–700, ze sporadycznym subtelnym użyciem osi `wdth`
- **Tekst:** `IBM Plex Sans`, wagi 400–600, dla body, nav, CTA, formularzy i opisów
- **Utility (etykiety, metadane):** `IBM Plex Mono`, waga 500, wyłącznie do danych technicznych
- **Skąd fonty:** `next/font/google`, `display: swap`, subset `latin-ext`

Na poziomie roli utrzymujemy kontrast między editorialowym displayem, spokojnym tekstem i utility.
Nie dobieramy fontu z samej nazwy ani z chwilowej mody; wybór musi wspierać krótki, pewny copy i
nie może przesuwać marki w stronę luksusowego ślubu.

## Layout

- **Siatka:** 12 kolumn desktop, 8 tablet, 4 mobile; globalny canvas do 1760 px, gap 20–24 px desktop / 16–20 px tablet / 12 px mobile
- **Rytm pionowy:** `wide → detail → wide → pause → burst → stillness`; immersive density przeplatane editorial pause
- **Kompozycje sekcji:** hero frame, contact strip, story pair, full-bleed chapter, index/thumb rail, editorial rows i split layouts

Nie wszystko jest kartą. Stories powinny działać jak reportaże i wejścia w kontekst, nie jak
siatka anonimowych kafelków.

## Fotografia — połowa efektu wizualnego

### Co ma być na zdjęciach

- sport: akcja, emocja, zawodnik, drużyna, publiczność, sponsorzy, detale i miejsce;
- motorsport: tor, paddock/pit, kierowca, zespół, samochód, przygotowanie, napięcie przed startem i atmosfera po wyścigu;
- wildlife/outdoor: autentyczne zachowanie zwierząt, naturalne światło, środowisko i cierpliwa obserwacja;
- w każdej historii: action + people + details + environment, jeśli materiał faktycznie to zawiera.

### Hero

- **Kadr:** najmocniejsze pojedyncze zdjęcie, które od razu niesie moment, ruch lub napięcie; wybór musi pochodzić z realnego portfolio
- **Miejsce na tekst:** spokojny obszar kadru albo kontrolowany overlay; tekst nie może zasłaniać kluczowej akcji
- Hero jest LCP strony: `priority`, zarezerwowane wymiary i opisowy `alt` wynikający z prawdziwego zdjęcia

### Światło i grading — jeden język

- **Temperatura:** naturalna i zależna od realnego światła sceny; całość ma pozostać spójna, bez sztucznego „gold look”
- **Kontrast i nasycenie:** wyraźny kontrast, autentyczne kolory i światło; fotografia może być surowa, ale nie agresywna
- **Czego nie robimy:** filtrów à la aplikacja mobilna, mocnych winiet, HDR-owych obwódek, metalicznego złota i ujednolicania wszystkich zdjęć do jednej sztucznej temperatury

### Kompozycja i formaty

Trzymamy różne role kadru — nie sprowadzamy całego portfolio do identycznych prostokątów:

- 3:2 — główny format reportażowy/editorialowy;
- 4:5 — pion pod social media i wybrane portrety/action;
- 16:9 — szeroki hero, środowisko i mocny kontekst miejsca.
- 2.2:1–2.4:1 — wybrane pasy cinematic;
- 1:1 — rzadko, tylko gdy wymaga tego konkretne zdjęcie.

Każdy kadr ma docelową szerokość w `TARGETS` w `scripts/prepare-images.mjs`.

### Shot list do sesji

| #   | Ujęcie                                       | Proporcja  | Gdzie na stronie     | Uwagi                                         |
| --- | -------------------------------------------- | ---------- | -------------------- | --------------------------------------------- |
| 01  | Hero: pojedynczy moment akcji lub napięcia   | 16:9 / 3:2 | Hero                 | Spokojne miejsce pod krótki tekst             |
| 02  | Sport — action zawodnika                     | 3:2        | Sport / stories      | Ruch i czytelna emocja                        |
| 03  | Sport — ludzie, publiczność, emocje          | 4:5 / 3:2  | Stories / proof      | Nie tylko sama akcja                          |
| 04  | Motorsport — tor i prędkość                  | 16:9 / 3:2 | Motorsport           | Samochód w kontekście, nie katalogowy produkt |
| 05  | Motorsport — paddock, pit, kierowca i zespół | 4:5 / 3:2  | Story / oferta       | Relacja i atmosfera weekendu                  |
| 06  | Detale wydarzenia i sponsorów                | 4:5 / 3:2  | Story / proof        | Tylko przy prawach do publikacji              |
| 07  | Wildlife — zwierzę w środowisku              | 3:2 / 16:9 | Wildlife             | Naturalne światło i obserwacja                |
| 08  | Wildlife — detal zachowania lub faktury      | 4:5 / 3:2  | Wildlife / editorial | Bez stockowego charakteru                     |

## Ikony

- **Źródło / styl:** proste line icons, stroke 1–1.5 px, bez wypełnień, geometryczne i optycznie niewielkie
- Ikony domenowe sport, motorsport i komercja oraz strzałki CTA korzystają ze wspólnego prymitywu `LineIcon` i jednego stylu linii.
- Nie używamy ikon aparatu, shuttera, obiektywu, autofocus reticle, speedometru, łap, zwierząt, trophy ani podium.
- Ikona nie jest jedynym nośnikiem informacji i nie konkuruje z fotografią.

## Mobile

Mobile jest uproszczeniem, nie pomniejszeniem desktopu.

- Upraszczamy asymetryczne układy, ograniczamy liczbę widocznych metadanych, wyłączamy pinning i ciężkie efekty scrollowe.
- Priorytetem jest obraz, deskryptor specjalizacji i bezpośrednie CTA kontaktowe.
- Stories pozostają reportażami, ale mogą przejść w prostą sekwencję obraz → kontekst → usługa → CTA.
- Telefon jest najważniejszym CTA na małym ekranie; formularz nadal kwalifikuje zapytanie.
- Każda animacja ma ścieżkę `prefers-reduced-motion`.
