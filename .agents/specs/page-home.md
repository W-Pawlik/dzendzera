# page — Homepage DŻENDŻERA

- **Funkcja w lejku:** impact → orientation → immersion → proof → offer → fit → contact
- **Funkcja sprzedażowa:** pokazać dwa różne rytmy pracy fotografa i doprowadzić odbiorcę do jakościowego zapytania.
- **Kotwice:** `SECTION_IDS` w `src/data/navigation.ts`
- **Podstrona-rozwinięcie:** brak w MVP; historie i obszary mogą później dostać osobne trasy.
- **Budżet motion:** charakterystyczny hero, zoomowa sekwencja story, przejście Performance →
  Wildlife oraz pozioma contact sheet Performance; reszta pozostaje lekka i progresywna.

## Copy

Pełne copy dla polskiego i angielskiego wariantu znajduje się w `src/i18n/dictionaries/pl.ts`
i `src/i18n/dictionaries/en.ts`, w gałęzi `home`. Nagłówki mają jawny podział na linie.

## Fakty do potwierdzenia

- Finalne zdjęcia, logo, ceny, adres e-mail, dane kontaktowe i social media — `TODO(brief)`.
- Nazwy przykładowych wydarzeń, lata, lokalizacje, klienci, opinie i dane EXIF nie są dopisywane.
- Zdjęcia w `public/images/sport/`, `public/images/wildlife/` i `public/images/transition/`
  pochodzą z dostarczonego pakietu fotografa i są
  używane jako lokalne assety strony. Oryginały pozostają poza repozytorium.

## Struktura

1. Hero z jednym `h1`, trzema warstwowymi kadrami i CTA.
2. `Two Fields` oddziela Performance od Wildlife.
3. Performance: intro, pozioma contact sheet, oferta, story.
4. Przejście rytmu.
5. Wildlife: intro z interaktywną galerią bento i lightboxem, oferta.
6. About, Selected Stories, Scope / Pricing, Process.
7. Enquiry z formularzem Server Action.

Sekcje używają semantycznych `section`, `h1`–`h3`, `figure`, `figcaption`, `ol`, `details`
i `fieldset`. Oferta i pricing pozostają czytelne bez JavaScriptu.

## Dane

`src/data/portfolio.ts` zawiera typowane kadry z `src`, wymiarami, kategorią, kluczem alt i
opcjonalnym focal pointem. `src/i18n/dictionaries/*` zawiera lokalizowane alt texty.

## Zachowanie — desktop

Desktop dostaje layered hero, 12-kolumnowy layout, różne proporcje obrazów, natywną poziomą
contact sheet Performance oraz rozdzielone światy Performance / Wildlife. Hero ma jedną
dominującą fotografię sportową po prawej, mały frame wildlife nachodzący na jej dolny róg i trzeci
czytelny frame motorsportowy przy prawej krawędzi. Lewa kolumna pozostaje near-black i nie
nakłada największego nagłówka na fotografię. Nie ma scroll-jackingu ani długiej pustej fazy po hero.

Hero zajmuje jeden viewport pod navbar. Wszystkie trzy kadry pozostają stabilne po wejściu:
dominant frame sportowy prowadzi kompozycję, wildlife nachodzi na jego dolny róg, a trzeci frame
motorsportowy jest czytelny przy prawej krawędzi. Hero przechodzi bez pustej fazy do `Two Fields`.

`Two Fields` ma czysty kadr po prawej i czarną kolumnę informacyjną po lewej. Po wejściu widoczny
jest Performance, a kolejne trzy kroki są dopisywane jeden pod drugim po kolejnych gestach scrolla.
Następnie następuje jedna płynna wymiana obrazu na Wildlife i analogicznie pojawiają się trzy kroki
tego pola. Jeden gest daje jeden krok, bez zatrzymywania się pomiędzy stanami. Dolny pasek postępu
pozostaje w czarnej kolumnie i pokazuje całą sześciostopniową sekwencję.

Przejście Performance → Wildlife nie zmienia rozmiaru żadnego zdjęcia przez `scaleX` ani `scaleY`.
Oba kadry zajmują tę samą scenę i wykonują jedną krótką, płynną wymianę przez crossfade bez
przesuwania zdjęć. Nie ma drugiej wymiany ani ściskania fotografii. Galeria Wildlife używa kontrolowanego editorial
gridu bento z mniejszymi, różnymi proporcjami kadrów, umieszczonego bezpośrednio pod nagłówkiem `CZEKAJ. OBSERWUJ. REAGUJ.`. Kliknięcie otwiera wybrany kadr w lightboxie;
zamknięcie działa przez przycisk, kliknięcie tła albo Escape, a focus wraca do wybranego zdjęcia.

## Zachowanie — mobile

Naturalny pionowy flow; hero upraszcza się do dominant image, galerie przechodzą w pionową
sekwencję, Performance contact sheet pozostaje krótką natywną rail, a oferta i ceny używają
rodzimych `details`. Wszystkie CTA mają wygodny obszar dotyku.

## Animacje

| Element                        | Narzędzie            | Token czasu               | Easing                    |
| ------------------------------ | -------------------- | ------------------------- | ------------------------- |
| Hero reveal                    | CSS                  | `duration-hero`           | `out-quint`               |
| Obrazy galerii                 | CSS hover            | `duration-hero`           | `out-quint`               |
| Sekcje tekstowe                | `Reveal` / CSS       | `duration-reveal`         | `out-quint`               |
| Przejście rytmu i światło słów | Motion / CSS         | `DURATION` / `SCROLL_LIT` | `out-quint` / liniowy     |
| Contact sheet Performance      | Motion for React     | `DURATION.base`           | `inOut-quart`             |
| Performance story zoom         | Motion for React     | `DURATION.hero`           | `out-quint`               |
| Podgląd i drawer oferty        | Motion for React     | `DURATION`                | `out-quart` / `out-quint` |
| Timeline procesu               | Motion for React     | `DURATION.slow`           | `out-quint`               |
| Menu mobilne                   | istniejący `Overlay` | `duration-fast`           | `out-quart`               |

Motion pozostaje sterowany natywnym scrollem i nie blokuje wejścia użytkownika. Hero, wymiana
Performance → Wildlife i contact sheet są najmocniejszymi momentami; oferta, Wildlife i proces
schodzą z intensywności. Podgląd oferty jest wyłączony dla touch i reduced motion, a kliknięcie
wiersza na urządzeniu z precyzyjnym wskaźnikiem otwiera panel z prawej. Na małym ekranie zdjęcie
pozostaje dostępne w rozwiniętych szczegółach.

## Reduced motion

Globalny kontrakt CSS usuwa reveal, clip-path i transformacje. Pozioma galeria pozostaje
natywną rail, a cała treść zachowuje naturalną kolejność DOM.

## Assety

Zdjęcia fotografa są zdefiniowane w `src/data/portfolio.ts` i przygotowane przez
`scripts/prepare-images.mjs`. Oryginalne pliki pozostają poza repozytorium; wersje w `public`
to zoptymalizowane kopie robocze.

## SEO

Homepage ma jedno `h1`, logiczne `h2` dla Performance / Wildlife / kolejnych rozdziałów,
opisowe alt texty i metadane w słownikach. Dane strukturalne i szczegółowe story routes
pozostają odłożone do momentu potwierdzenia faktów.

## Testy

- słowniki zachowują identyczny kształt PL/EN,
- schema formularza obejmuje typ projektu oraz opcjonalne dane briefu,
- istniejące testy UI, motion, walidacji i build muszą przechodzić,
- ręczna kontrola: 360 / 390 / 768 / 1024 / 1440 / 1920 px, klawiatura i reduced motion.
