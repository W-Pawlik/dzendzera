# .agents — system instrukcji dla AI

Ten katalog jest kontraktem między człowiekiem a agentem AI pracującym w tym repozytorium.
Opisuje **czym jest projekt**, **jak ma wyglądać**, **jak ma być zbudowany** i **kiedy zadanie
jest skończone**.

Jeżeli kod i te dokumenty się rozjeżdżają, to jest błąd — napraw jedno albo drugie w tym samym
zadaniu.

## Stan: branding i design system przeniesione, projekt przed wireframe’em i danymi firmy

Repozytorium ma tooling, bramkę jakości, i18n, SEO, formularz, routing i primitives. Branding
DŻENDŻERA został dostarczony i przeniesiony do dokumentacji projektu: strategia jest w
[`10-brand-strategy.md`](10-brand-strategy.md), kierunek wizualny w
[`01-brand-and-design.md`](01-brand-and-design.md), a wejście źródłowe w
[`intake/01-branding-input.md`](intake/01-branding-input.md).

Nie ma jeszcze zatwierdzonego wireframe’u ani prawdziwych danych operacyjnych firmy. Tokeny
wizualne są ustalone na podstawie `design-system.md`; nadal nie wolno zgadywać danych firmy ani
implementować sekcji bez specyfikacji.

Zanim cokolwiek zaimplementujesz, przejdź procedurę z [11-bootstrap.md](11-bootstrap.md):
ona zamienia dostarczone dokumenty wejściowe (branding, wireframe, fakty o firmie) na wypełniony
brief, strategię marki, kierunek wizualny i tokeny.

Dokumenty oznaczone niżej jako **TEMPLATKA** są do wypełnienia w tej procedurze. W tym projekcie
strategia marki, kierunek wykonawczy i tokeny są już wypełnione; brief pozostaje częściowy.
Dopóki nie ma wireframe’u i specyfikacji, wolno pisać wyłącznie kod infrastrukturalny — nie sekcje strony.

## Zasada nadrzędna

> Ta strona ma wyglądać jak realizacja, za którą klient zapłacił za branding, UX/UI, development
> i motion design. Nie jak szablon strony lokalnej firmy.

Każda decyzja implementacyjna rozstrzygana jest na korzyść **poczucia jakości**, nie na korzyść
liczby efektów.

Druga zasada, obowiązująca w każdym projekcie z tej templatki: **to strona prawdziwej firmy.**
Klient ma po niej zadzwonić, napisać albo przyjechać. Dane kontaktowe, godziny, adres, ceny
i zakres usług muszą być prawdziwe i łatwe do znalezienia. Efekt wizualny nigdy nie może
utrudniać kontaktu.

## Kolejność czytania

| Plik                                                                       | Kiedy jest obowiązkowy                                                        |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| [11-bootstrap.md](11-bootstrap.md)                                         | Start projektu z templatki. Raz, na początku.                                 |
| [00-project-brief.md](00-project-brief.md) **CZĘŚCIOWO**                   | Zawsze. Firma, oferta, cel strony, lista sekcji i podstron.                   |
| [10-brand-strategy.md](10-brand-strategy.md)                               | Zawsze. Kim jest marka, komu sprzedaje, jakim tonem, jakimi hasłami.          |
| [01-brand-and-design.md](01-brand-and-design.md) **CZĘŚCIOWO**             | Każda praca wizualna: layout, typografia, kolor, fotografia.                  |
| [02-design-system.md](02-design-system.md)                                 | Każda linia CSS/Tailwind. Tokeny, primitives, zakazy.                         |
| [03-architecture.md](03-architecture.md)                                   | Każdy nowy plik. Struktura katalogów, granica serwer/klient, przepływ danych. |
| [04-coding-standards.md](04-coding-standards.md)                           | Każda linia TypeScriptu.                                                      |
| [05-animation-system.md](05-animation-system.md)                           | Każda animacja. Podział Motion / GSAP / CSS, scroll, timing, reduced motion.  |
| [06-testing.md](06-testing.md)                                             | Każda zmiana logiki lub komponentu.                                           |
| [07-quality-and-workflow.md](07-quality-and-workflow.md)                   | Przed zgłoszeniem zadania jako skończonego.                                   |
| [08-accessibility-and-performance.md](08-accessibility-and-performance.md) | Sekcje z obrazami, animacjami, formularzem. SEO, w tym lokalne.               |
| [09-content-and-copy.md](09-content-and-copy.md)                           | Każdy tekst widoczny dla użytkownika.                                         |

Dodatkowo:

- [intake/](intake/README.md) — szablony dokumentów wejściowych od klienta (branding, wireframe,
  fakty o firmie). To **wejście** procesu, nie dokumentacja projektu.
- [checklists/](checklists/) — listy kontrolne do odhaczenia przed zakończeniem zadania
  i przed publikacją.
- [decisions/](decisions/README.md) — decyzje architektoniczne (ADR). Zmieniasz decyzję →
  dopisujesz ADR, nie edytujesz starego.
- [specs/](specs/README.md) — specyfikacje pojedynczych sekcji i podstron, tworzone przed
  implementacją.

### Kontekst marki DŻENDŻERA

- Główna idea: **INSTINCT IN MOTION.**
- Deskryptor: **SPORT • MOTORSPORT • WILDLIFE**.
- Poziom: **premium specialist / upper-middle professional**.
- Główna konwersja: **Sprawdź dostępność / Zapytaj o termin**.
- Zasada: fotografia jest bohaterem; branding ma ją kadrować, nie konkurować z nią.
- Zakazane przesunięcie: black & gold luxury, wedding-style serif, agresywny racing, sygnet aparatu
  jako główny znak, generyczne karty i sztuczny social proof.

Pełne zasady i bank haseł są wyłącznie w [`10-brand-strategy.md`](10-brand-strategy.md). Nie
twórz nowego sloganu w komponencie ani słowniku.

## Reguły pracy agenta

1. **Nie zaczynaj implementacji sekcji ani podstrony bez specyfikacji.** Jedna sekcja = jeden plik
   w `specs/`, zaakceptowany przed kodem.
2. **Nie dodawaj bibliotek.** Stack jest zamknięty
   ([ADR-0001](decisions/0001-stack-and-animation-split.md)). Nowa zależność wymaga ADR
   i zgody właściciela repo.
3. **Nie wymyślaj tokenów w locie.** Brakuje wartości → dodaj token w `src/styles/theme.css`
   i pokaż go na `/system`. Hexa, rozmiaru w pikselach ani krzywej bezier nie ma prawa być
   w komponencie.
4. **Nie oznaczaj zadania jako gotowego bez `pnpm check`.** Musi przejść formatowanie, lint,
   typy i testy.
5. **Nie zostawiaj martwego kodu.** Brak nieużywanych komponentów, propsów, plików,
   „na przyszłość”.
6. **Nie zgaduj treści ani faktów o firmie.** Copy pochodzi z briefu albo ze słowników.
   Nie ma treści → zapytaj. Wymyślony adres, cena albo opinia to nie placeholder,
   to dezinformacja.
7. **Nie przesuwaj marki.** Poziom, ton i hasła są ustalone w [10-brand-strategy.md](10-brand-strategy.md).
   Każda sekcja przechodzi testy decyzyjne z tego dokumentu.
8. **Nie dodawaj podstrony, której nie ma w briefie.** Routing na to pozwala
   ([ADR-0006](decisions/0006-landing-plus-detail-pages.md)), ale każda trasa musi mieć powód
   sprzedażowy albo SEO i wpis w `src/data/routes.ts`.
9. **Nie zmieniaj reguły w tych dokumentach po cichu.** Zmiana zasady = zmiana dokumentu w tym
   samym zadaniu, a przy decyzji architektonicznej — nowy ADR.
