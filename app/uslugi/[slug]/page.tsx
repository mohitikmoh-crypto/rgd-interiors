import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { ContactSection } from '@/components/contact-section'
import { ProjectCard } from '@/components/projects/project-card'
import { PageIntro } from '@/components/site/page-intro'
import { Container, Eyebrow } from '@/components/site/section-heading'
import { getProjects, getService, getServices, getSiteInfo, projectCategories } from '@/lib/cms'
import { siteConfig } from '@/lib/site'

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = await getService((await params).slug)
  if (!service) return {}
  return {
    title: service.data.seoTitle,
    description: service.data.seoDescription,
    alternates: { canonical: `/uslugi/${service.slug}` },
    openGraph: { images: [{ url: service.data.image, alt: service.data.imageAlt }] },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [service, projects, site] = await Promise.all([getService(slug), getProjects(), getSiteInfo()])
  if (!service) notFound()
  const { data } = service

  const category = (Object.keys(projectCategories) as (keyof typeof projectCategories)[]).find(
    (k) => projectCategories[k].serviceSlug === slug,
  )
  const related = projects.filter((p) => p.data.category === category).slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: data.title,
    description: data.seoDescription,
    url: `${siteConfig.url}/uslugi/${slug}`,
    provider: { '@type': 'ProfessionalService', name: siteConfig.name, url: siteConfig.url },
  }

  return (
    <>
      <PageIntro
        eyebrow="Услуга"
        title={data.title}
        lead={data.lead}
        breadcrumbs={[{ href: '/uslugi', label: 'Услуги' }, { label: data.shortTitle }]}
      />

      <section className="border-b py-16 md:py-24">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="flex flex-col gap-10 lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden bg-muted">
              <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            </div>
            <Content markdown={service.body} className="rgd-prose max-w-2xl" />
          </div>

          <aside className="flex flex-col gap-10 lg:col-span-4 lg:col-start-9">
            <div className="flex flex-col gap-4">
              <Eyebrow>Для кого</Eyebrow>
              <p className="leading-relaxed text-pretty">{data.audience}</p>
            </div>
            <div className="flex flex-col gap-4">
              <Eyebrow>Что входит</Eyebrow>
              <ul className="border-t">
                {data.includes.map((item) => (
                  <li key={item} className="flex gap-3 border-b py-3 text-sm leading-relaxed">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {data.deliverables.length > 0 && (
              <div className="flex flex-col gap-4 bg-ink p-6 text-ink-foreground">
                <Eyebrow className="text-ink-foreground/60">Вы получаете</Eyebrow>
                <ul className="flex flex-col gap-3">
                  {data.deliverables.map((d) => (
                    <li key={d} className="text-sm leading-relaxed">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <Link
              href={`/uslugi/${slug}#zayavka`}
              className="group inline-flex h-14 items-center justify-center gap-3 bg-primary px-7 font-medium text-primary-foreground transition-colors hover:bg-foreground"
            >
              Обсудить проект
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </aside>
        </Container>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-b py-16 md:py-24">
          <Container className="flex flex-col gap-12">
            <div className="flex items-end justify-between gap-6">
              <h2 id="related-title" className="text-3xl font-medium tracking-tight md:text-4xl">
                Проекты по направлению
              </h2>
              <Link
                href={`/proekty?kategoriya=${category}`}
                className="text-sm font-medium underline underline-offset-8 hover:text-primary"
              >
                Все
              </Link>
            </div>
            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <ContactSection site={site} defaultService={slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </>
  )
}
