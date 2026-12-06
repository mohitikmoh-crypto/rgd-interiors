import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ContactSection } from '@/components/contact-section'
import { ProjectCatalog } from '@/components/projects/project-catalog'
import { PageIntro } from '@/components/site/page-intro'
import { Container } from '@/components/site/section-heading'
import { getProjects, getSiteInfo } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Проекты: интерьеры квартир, домов, офисов и коммерческих помещений',
  description: 'Каталог проектов Red Gates Design с фильтрацией по направлениям: жилые, коммерческие помещения и аудит.',
  alternates: { canonical: '/proekty' },
}

export default async function ProjectsPage() {
  const [projects, site] = await Promise.all([getProjects(), getSiteInfo()])
  const hasDemo = projects.some((p) => p.data.isDemo)

  return (
    <>
      <PageIntro
        eyebrow="Проекты"
        title="Каталог проектов"
        lead={
          hasDemo
            ? 'Портфолио студии формируется. Карточки с отметкой «Демо» показывают структуру кейса — задачу, решение и состав проекта — и будут заменены реальными объектами.'
            : 'Жилые и коммерческие интерьеры и результаты аудита пространств.'
        }
        breadcrumbs={[{ label: 'Проекты' }]}
      />
      <section className="border-b py-14 md:py-20">
        <Container>
          <Suspense fallback={null}>
            <ProjectCatalog projects={projects} />
          </Suspense>
        </Container>
      </section>
      <ContactSection site={site} title="Обсудим ваш проект" />
    </>
  )
}
