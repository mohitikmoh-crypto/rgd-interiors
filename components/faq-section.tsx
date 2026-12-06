import { Plus } from 'lucide-react'
import type { getFaq } from '@/lib/cms'
import { Container, Eyebrow } from '@/components/site/section-heading'

type FaqItem = Awaited<ReturnType<typeof getFaq>>[number]

export function FaqSection({ items }: { items: FaqItem[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.data.question,
      acceptedAnswer: { '@type': 'Answer', text: i.data.answer },
    })),
  }

  return (
    <section aria-labelledby="faq-title" className="border-b py-20 md:py-32">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Eyebrow>Вопросы</Eyebrow>
          <h2 id="faq-title" className="text-3xl font-medium leading-[1.05] tracking-tight text-balance md:text-5xl">
            Частые вопросы
          </h2>
        </div>
        <div className="border-t lg:col-span-7 lg:col-start-6">
          {items.map((item) => (
            <details key={item.slug} className="group border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium tracking-tight transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                {item.data.question}
                <Plus
                  className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45 group-open:text-primary"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-muted-foreground text-pretty">{item.data.answer}</p>
            </details>
          ))}
        </div>
      </Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </section>
  )
}
