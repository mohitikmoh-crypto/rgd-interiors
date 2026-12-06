import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Project } from '@/lib/cms'
import { ProjectCard } from '@/components/projects/project-card'
import { Container, SectionHeading } from '@/components/site/section-heading'

export function ProjectsPreview({ projects }: { projects: Project[] }) {
  const hasDemo = projects.some((p) => p.data.isDemo)
  return (
    <section aria-labelledby="projects-title" className="border-b py-20 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Проекты"
          title={<span id="projects-title">Каталог проектов</span>}
          description={
            hasDemo
              ? 'Портфолио студии формируется. Карточки с отметкой «Демо» показывают структуру будущих кейсов и будут заменены реальными объектами.'
              : 'Жилые и коммерческие интерьеры, а также результаты аудита пространств.'
          }
        />
        <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <div className="mt-14 flex justify-center">
          <Link
            href="/proekty"
            className="group inline-flex h-12 items-center gap-3 border border-foreground px-6 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
          >
            Все проекты
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  )
}
