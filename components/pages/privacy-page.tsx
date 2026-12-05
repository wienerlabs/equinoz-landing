import JsonLd from '@/components/json-ld'
import { privacy, type PrivacyBlock } from '@/lib/content/privacy'
import { ui } from '@/lib/content/ui'
import type { Lang } from '@/lib/i18n'
import { breadcrumbLd } from '@/lib/seo'
import { site } from '@/lib/site'

const UPDATED = '2026-12-05'

const contacts = new RegExp(`(${[site.email, site.whatsapp.display].map((value) => value.replace(/[.+]/g, '\\$&')).join('|')})`)

function Linked({ text }: { text: string }) {
  return text.split(contacts).map((part, index) => {
    if (part === site.email) {
      return (
        <a key={index} href={`mailto:${site.email}`} className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
          {part}
        </a>
      )
    }
    if (part === site.whatsapp.display) {
      return (
        <a
          key={index}
          href={`https://wa.me/${site.whatsapp.digits}`}
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
        >
          {part}
        </a>
      )
    }
    return part
  })
}

function Block({ block, lang }: { block: PrivacyBlock; lang: Lang }) {
  if ('list' in block) {
    return (
      <ul className="space-y-3">
        {block.list.map((item) => (
          <li key={item.en} className="flex gap-4">
            <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
            <span>
              <Linked text={item[lang]} />
            </span>
          </li>
        ))}
      </ul>
    )
  }
  return (
    <p>
      <Linked text={block.text[lang]} />
    </p>
  )
}

export default function PrivacyPage({ lang }: { lang: Lang }) {
  const updated = (
    <>
      {privacy.updatedLabel[lang]}: <time dateTime={UPDATED}>{privacy.updated[lang]}</time>
    </>
  )
  return (
    <>
      <JsonLd
        data={breadcrumbLd(lang, [
          { name: ui.home[lang], key: 'home' },
          { name: ui.privacy[lang], key: 'privacy' },
        ])}
      />
      <section className="bg-night text-sand">
        <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-40 sm:px-8 lg:px-12 lg:pt-48">
          <p className="eyebrow mb-6 text-clay/60">{updated}</p>
          <h1 data-split className="max-w-[18ch] text-[clamp(2.7rem,7vw,7rem)] leading-[0.92] tracking-[-0.035em]">
            {privacy.title[lang]}
          </h1>
          <p data-reveal className="mt-8 max-w-2xl text-lg leading-relaxed text-clay/85">
            {privacy.lead[lang]}
          </p>
        </div>
      </section>

      <section data-theme="light" className="bg-sand text-ink">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-32">
          <nav aria-labelledby="privacy-contents" className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 id="privacy-contents" className="eyebrow mb-6 font-sans text-ink/55">
                {privacy.onThisPage[lang]}
              </h2>
              <ol className="space-y-3">
                {privacy.sections.map((section, index) => (
                  <li key={section.id.en} className="flex gap-4">
                    <span className="tabular w-6 shrink-0 pt-[0.2em] text-xs text-ink/40">{String(index + 1).padStart(2, '0')}</span>
                    <a href={`#${section.id[lang]}`} className="link-line text-ink/70 hover:text-ink">
                      {section.title[lang]}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="lg:col-span-7 lg:col-start-6">
            {privacy.sections.map((section, index) => (
              <section
                key={section.id.en}
                id={section.id[lang]}
                aria-labelledby={`${section.id[lang]}-title`}
                className="scroll-mt-28 border-t border-ink/15 py-12 first:pt-0 first:border-t-0 lg:py-14 lg:first:pt-0"
              >
                <span className="font-display text-sm text-terracotta">{String(index + 1).padStart(2, '0')}</span>
                <h2 id={`${section.id[lang]}-title`} className="mt-3 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight tracking-[-0.03em]">
                  {section.title[lang]}
                </h2>
                <div className="mt-6 max-w-2xl space-y-5 text-[1.0625rem] leading-relaxed text-ink/75">
                  {section.blocks.map((block, blockIndex) => (
                    <Block key={blockIndex} block={block} lang={lang} />
                  ))}
                </div>
              </section>
            ))}
            <p className="border-t border-ink/15 pt-8 text-sm text-ink/55">{updated}</p>
          </div>
        </div>
      </section>
    </>
  )
}
