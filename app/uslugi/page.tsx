import type { Metadata } from 'next'
import { ContactSection } from '@/components/contact-section'
import { ProcessSection } from '@/components/home/process-section'
import { ServicesSection } from '@/components/home/services-section'
import { PageIntro } from '@/components/site/page-intro'
import { getServices, getSiteInfo } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Услуги: дизайн жилых и коммерческих интерьеров, аудит помещений',
  description:
    'Проектирование квартир и домов, дизайн офисов, магазинов и кафе, технический и функциональный аудит помещений. Состав работ и формат сотрудничества.',
  alternates: { canonical: '/uslugi' },
}

export default async function ServicesPage() {
  const [services, site] = await Promise.all([getServices(), getSiteInfo()])
  return (
    <>
      <PageIntro
        eyebrow="Услуги"
        title="Проектирование и аудит пространств"
        lead="Работаем с жилыми и коммерческими объектами на любой стадии: от пустой коробки до помещения, которое нужно оценить перед покупкой, арендой или ремонтом."
        breadcrumbs={[{ label: 'Услуги' }]}
      />
      <ServicesSection services={services} />
      <ProcessSection />
      <ContactSection site={site} />
    </>
  )
}
