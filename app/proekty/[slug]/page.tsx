import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { PageIntro } from '@/components/site/page-intro'
import { Container, Eyebrow } from '@/components/site/section-heading'
import { getProject, getProjects, projectCategories } from '@/lib/cms'

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = await getProject((await params).slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.data.summary,
    alternates: { canonical: `/proekty/${project.slug}` },
    openGraph: { images: [{ url: project.data.cover, alt: project.data.coverAlt }] },
    robots: project.data.isDemo ? { index: false, follow: true } : undefined,
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [project, all] = await Promise.all([getProject(slug), getProjects()])
  if (!project) notFound()
  const { data } = project
  const category = projectCategories[data.category]

  const index = all.findIndex((p) => p.slug === slug)
  const next = all[(index + 1) % all.length]

  const facts = [
    ['Направление', category.label],
    ['Объект', data.objectType],
    ['Площадь', data.area],
    ['Локация', data.location],
    ['Год', data.year],
  ].filter((f): f is [string, string] => Boolean(f[1]))

  return (
    <>
      <PageIntro
        eyebrow={data.isDemo ? `${category.label} · Демонстрационный кейс` : category.label}
        title={project.title}
        lead={data.summary}
        breadcrumbs={[{ href: '/proekty', label: 'Проекты' }, { label: project.title }]}
      />

      {data.isDemo && (
        <div className="border-b bg-secondary">
          <Container className="py-4 text-sm text-muted-foreground">
            Это демонстрационная карточка, показывающая структуру будущего кейса. Изображения — иллюстративные
            визуализации, а не реализованный объект.
          </Container>
        </div>
      )}

      <section className="border-b py-16 md:py-24">
        <Container className="flex flex-col gap-16">
          <div className="relative aspect-[16/9] overflow-hidden bg-muted">
            <Image src={data.cover} alt={data.coverAlt} fill priority sizes="100vw" className="object-cover" />
          </div>

          <div className="grid gap-14 lg:grid-cols-12">
            <dl className="grid grid-cols-2 gap-px self-start bg-border lg:col-span-4 lg:grid-cols-1">
              {facts.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 bg-background py-4 pr-4">
                  <dt className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col gap-12 lg:col-span-7 lg:col-start-6">
              <div className="flex flex-col gap-4">
                <Eyebrow>Задача</Eyebrow>
                <p className="text-xl leading-relaxed text-pretty">{data.task}</p>
              </div>
              <div className="flex flex-col gap-4">
                <Eyebrow>Решение</Eyebrow>
                <p className="text-xl leading-relaxed text-pretty">{data.solution}</p>
              </div>
              {project.body.trim() && <Content markdown={project.body} className="rgd-prose" />}
            </div>
          </div>

          {data.gallery.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2">
              {data.gallery.map((src, i) => (
                <div key={src} className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={src}
                    alt={`${project.title} — изображение ${i + 1}`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className="py-14">
        <Container className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <Link href="/proekty" className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Все проекты
          </Link>
          {next && next.slug !== slug && (
            <Link href={`/proekty/${next.slug}`} className="group inline-flex items-center gap-3 text-right">
              <span className="flex flex-col">
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Следующий проект
                </span>
                <span className="text-lg font-medium tracking-tight group-hover:text-primary">{next.title}</span>
              </span>
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          )}
        </Container>
      </section>
    </>
  )
}
