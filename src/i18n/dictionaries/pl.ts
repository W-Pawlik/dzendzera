/**
 * Main-language copy. This file **defines the dictionary shape** — every other locale is
 * typed against it, so a key added here and forgotten elsewhere is a compile error.
 *
 * TODO(brief): every string below is a placeholder that names its own role. Replace them
 * with copy from the brief and the approved phrase bank
 * (.agents/10-brand-strategy.md#bank-haseł). Nothing here may be invented — see
 * .agents/09-content-and-copy.md.
 *
 * Rules that survive the rewrite:
 * - no user-visible text lives in a component,
 * - headlines are arrays: one entry per visual line, because the line break is a design
 *   decision,
 * - validation messages say what to do, not that something is invalid.
 *
 * No `as const` here, deliberately: literal types would turn every string in every other
 * dictionary into a type error for not being the Polish one.
 */
export const pl = {
  meta: {
    title: 'TODO(brief): Nazwa firmy — czym się zajmuje',
    description:
      'TODO(brief): jedno zdanie o tym, co firma robi, dla kogo i gdzie. 150–160 znaków.',
  },

  common: {
    skipToContent: 'Przejdź do treści',
    from: 'od',
    phone: 'Telefon',
    email: 'E-mail',
    address: 'Adres',
    openingHours: 'Godziny otwarcia',
    languageSwitcher: 'Zmień język',
  },

  nav: {
    openMenu: 'Otwórz menu',
    closeMenu: 'Zamknij menu',
    /** TODO(brief): klucze muszą odpowiadać trasom w src/data/routes.ts. */
    items: {
      offer: 'TODO(brief): Oferta',
      about: 'TODO(brief): O nas',
      contact: 'Kontakt',
    },
    cta: 'TODO(brand): CTA z banku haseł',
  },

  footer: {
    navTitle: 'Strona',
    contactTitle: 'Kontakt',
    rights: 'Wszelkie prawa zastrzeżone.',
  },

  /** Zawartość strony startowej istnieje tylko do momentu pierwszej prawdziwej sekcji. */
  home: {
    label: 'Szkielet',
    headline: ['Templatka jest gotowa.', 'Treści jeszcze nie ma.'],
    body: 'Wypełnij brief i kierunek wizualny, a potem specyfikuj sekcje po kolei. Procedura: .agents/11-bootstrap.md.',
    cta: 'Zobacz design system',
  },

  notFound: {
    label: '404',
    headline: 'Nie ma takiej strony.',
    body: 'Adres mógł się zmienić albo zawierać literówkę.',
    cta: 'Wróć na stronę główną',
  },

  errorPage: {
    label: 'Błąd',
    headline: 'Coś się nie wczytało.',
    body: 'Spróbuj ponownie. Jeżeli to nie pomoże, zadzwoń — odbierzemy.',
    cta: 'Spróbuj ponownie',
  },

  contact: {
    label: 'Kontakt',
    headline: ['TODO(brief): nagłówek', 'sekcji kontaktu'],
    intro: 'TODO(brief): jedno zdanie, co się stanie po wysłaniu formularza.',
    submit: 'TODO(brand): CTA formularza',
    submitting: 'Wysyłamy...',
    optional: 'opcjonalnie',
    note: 'Bez zobowiązań.',
    successTitle: 'Dziękujemy.',
    successBody: 'TODO(brief): kto się odezwie i w jakim czasie.',
    errorTitle: 'Nie udało się wysłać.',
    errorBody: 'Spróbuj ponownie albo zadzwoń — to najszybsza droga.',
    consent: 'TODO(brief): treść klauzuli zgody na przetwarzanie danych.',
    fields: {
      name: 'Imię i nazwisko',
      phone: 'Telefon',
      email: 'E-mail',
      topic: 'Temat',
      message: 'W czym możemy pomóc?',
    },
    /** Klucze muszą pokrywać się z CONTACT_TOPICS w src/data/contact.ts. */
    topics: {
      general: 'TODO(brief): pytanie ogólne',
      offer: 'TODO(brief): wycena',
      service: 'TODO(brief): zamówienie usługi',
    },
  },

  validation: {
    name: 'Podaj imię i nazwisko.',
    phone: 'Podaj numer telefonu (9 cyfr).',
    email: 'Podaj poprawny adres e-mail.',
    topic: 'Wybierz temat.',
    message: 'Napisz kilka słów o sprawie.',
    consent: 'Zgoda jest wymagana, żebyśmy mogli się odezwać.',
    maxLength: 'Maksymalnie {max} znaków.',
  },
}
