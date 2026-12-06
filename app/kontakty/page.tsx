import type { Metadata } from 'next'
import { ContactSection } from '@/components/contact-section'
import { PageIntro } from '@/components/site/page-intro'
import { getSiteInfo } from '@/lib/cms'
import { leadServiceOptions } from '@/lib/lead-schema'

export const metadata: Metadata = {
  title: 'Контакты и заявка на проект',
  description: 'Свяжитесь с Red Gates Design: заявка на дизайн-проект интерьера, коммерческое пространство или аудит помещения.',
  alternates: { canonical: '/kontakty' },
}

export default async function ContactsPage({ searchParams }: { searchParams: Promise<{ usluga?: string }> }) {
  const [{ usluga }, site] = await Promise.all([searchParams, getSiteInfo()])
  const defaultService = leadServiceOptions.some((o) => o.value === usluga) ? usluga : undefined

  return (
    <>
      <PageIntro
        eyebrow="Контакты"
        title="Начнём с разговора о задаче"
        lead="Опишите объект и то, что вы хотите получить. Мы ответим, уточним детали и предложим формат работы."
        breadcrumbs={[{ label: 'Контакты' }]}
      />
      <ContactSection site={site} defaultService={defaultService} title="Заявка на проект" />
    </>
  )
}
