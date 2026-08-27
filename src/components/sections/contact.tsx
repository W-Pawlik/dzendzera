import { ContactForm } from '@/components/form/contact-form'
import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { SECTION_IDS } from '@/data/navigation'
import { getDictionary, getLocale } from '@/i18n/server'

/**
 * The one section shipped with the template — it exists as the **reference wiring**, not
 * as a design: server section, dictionary-sourced copy, one client island, anchor from
 * `SECTION_IDS`. Every other section is built the same way.
 *
 * TODO(brief): rewrite it against its own spec in `.agents/specs/` like any other
 * section. Its layout here is deliberately plain — the shape belongs to the wireframe,
 * not to the template.
 */
export async function ContactSection() {
  const dict = await getDictionary()
  const locale = await getLocale()

  return (
    <Section id={SECTION_IDS.contact} spacing="large">
      <Container>
        <SectionHeader
          index={1}
          label={dict.contact.label}
          headlineLines={dict.contact.headline}
          aside={<p>{dict.contact.intro}</p>}
        />

        <div className="mt-16">
          <ContactForm locale={locale} copy={dict.contact} />
        </div>
      </Container>
    </Section>
  )
}
