import type { Metadata } from 'next'
import { ContactSection } from '@/components/contact-section'
import { FaqSection } from '@/components/faq-section'
import { ApproachSection } from '@/components/home/approach-section'
import { ProcessSection } from '@/components/home/process-section'
import { PageIntro } from '@/components/site/page-intro'
import { Container, Eyebrow } from '@/components/site/section-heading'
import { getFaq, getSiteInfo } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'О студии: подход к проектированию интерьеров',
  description:
    'Red Gates Design проектирует интерьеры от функции к форме: анализ сценариев, точная рабочая документация и авторский надзор.',
  alternates: { canonical: '/o-studii' },
}

const values = [
  {
    title: 'Для частных заказчиков',
    text: 'Квартира или дом, где планировка, хранение, свет и инженерия продуманы под ваш образ жизни, а смета понятна до начала ремонта.',
  },
  {
    title: 'Для бизнеса',
    text: 'Пространство, которое поддерживает процессы, бренд и экономику объекта: от рабочих мест и потоков посетителей до требований к эксплуатации.',
  },
  {
    title: 'Для тех, кто принимает решение',
    text: 'Аудит помещения до покупки, аренды или ремонта — чтобы увидеть ограничения и возможности заранее, а не на стройке.',
  },
]

export default async function StudioPage() {
  const [faq, site] = await Promise.all([getFaq(), getSiteInfo()])
  return (
    <>
      <PageIntro
        eyebrow="Студия"
        title="Архитектурный подход к интерьеру"
        lead="Red Gates Design — студия проектирования жилых и коммерческих пространств. Красные ворота в названии — это вход: точка, где пространство начинает работать на человека."
        breadcrumbs={[{ label: 'Студия' }]}
      />
      <section aria-labelledby="for-whom" className="border-b py-20 md:py-28">
        <Container className="flex flex-col gap-14">
          <div className="flex flex-col gap-5">
            <Eyebrow>Кому мы полезны</Eyebrow>
            <h2 id="for-whom" className="max-w-3xl text-3xl font-medium leading-[1.05] tracking-tight text-balance md:text-5xl">
              Работаем с теми, кому важен результат, а не картинка
            </h2>
          </div>
          <ul className="grid gap-px bg-border md:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className="flex flex-col gap-4 bg-background py-8 md:px-8 md:first:pl-0">
                <h3 className="text-xl font-medium tracking-tight">{v.title}</h3>
                <p className="leading-relaxed text-muted-foreground text-pretty">{v.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <ApproachSection />
      <ProcessSection />
      <FaqSection items={faq} />
      <ContactSection site={site} />
    </>
  )
}
