import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Service } from '@/lib/cms'
import { cn } from '@/lib/utils'
import { Container, SectionHeading } from '@/components/site/section-heading'

export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section id="uslugi" aria-labelledby="services-title" className="border-b py-20 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Услуги"
          title={<span id="services-title">Три направления работы</span>}
          description="Проектируем жилые и коммерческие интерьеры с нуля или оцениваем существующее пространство, чтобы вы приняли решение до начала ремонта."
        />

        <div className="mt-16 flex flex-col md:mt-24">
          {services.map((service, i) => (
            <ServiceRow key={service.slug} service={service} reverse={i % 2 === 1} />
          ))}
        </div>
      </Container>
    </section>
  )
}

function ServiceRow({ service, reverse }: { service: Service; reverse: boolean }) {
  const { data, slug } = service
  return (
    <article
      aria-labelledby={`service-${slug}`}
      className="grid gap-8 border-t py-12 md:grid-cols-12 md:gap-10 md:py-16"
    >
      <div className={cn('relative aspect-[4/3] overflow-hidden bg-muted md:col-span-5', reverse && 'md:order-2 md:col-start-8')}>
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover transition-transform duration-700 hover:scale-[1.03]"
        />
      </div>

      <div className={cn('flex flex-col gap-8 md:col-span-6', reverse ? 'md:order-1 md:col-start-1' : 'md:col-start-7')}>
        <div className="flex flex-col gap-4">
          <h3 id={`service-${slug}`} className="text-2xl font-medium tracking-tight text-balance md:text-4xl">
            {data.shortTitle}
          </h3>
          <p className="text-lg leading-relaxed text-pretty">{data.lead}</p>
          <p className="leading-relaxed text-muted-foreground text-pretty">{data.audience}</p>
        </div>

        <ul className="grid gap-x-8 sm:grid-cols-2">
          {data.includes.slice(0, 6).map((item) => (
            <li key={item} className="flex gap-3 border-b py-3 text-sm leading-relaxed">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-primary" />
              {item}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-6">
          <Link
            href={`/kontakty?usluga=${slug}#zayavka`}
            className="group inline-flex h-12 items-center gap-3 bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-primary"
          >
            Обсудить проект
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            href={`/uslugi/${slug}`}
            className="text-sm font-medium underline decoration-border underline-offset-8 transition-colors hover:decoration-primary"
          >
            Подробнее об услуге
            <span className="sr-only">: {data.shortTitle}</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
