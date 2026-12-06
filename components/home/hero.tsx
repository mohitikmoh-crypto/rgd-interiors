import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Service } from '@/lib/cms'
import { Container } from '@/components/site/section-heading'

export function Hero({ services }: { services: Service[] }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b">
      <Container className="pt-10 pb-14 md:pt-16 md:pb-20">
        <div className="animate-rise flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span>Red Gates Design · Архитектура интерьеров</span>
          <span className="hidden sm:inline">Жилые · Коммерческие · Аудит</span>
        </div>

        <h1
          id="hero-title"
          className="animate-rise mt-8 max-w-[18ch] text-[clamp(2.4rem,6.4vw,6.25rem)] font-medium leading-[0.98] tracking-[-0.035em] text-balance [animation-delay:120ms]"
        >
          Проектируем пространства, в которых <span className="text-primary">форма</span> работает на функцию
        </h1>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12">
          <figure className="relative lg:col-span-8">
            <div className="animate-gate relative aspect-[16/10] overflow-hidden bg-muted [animation-delay:300ms]">
              <Image
                src="/images/hero.png"
                alt="Интерьер из архитектурного бетона с красным порталом, ведущим в коридор"
                fill
                priority
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 right-0 left-0 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground md:flex"
            >
              <span className="h-2 w-px bg-foreground/40" />
              <span className="h-px flex-1 bg-foreground/25" />
              <span>Форма ↔ Функция</span>
              <span className="h-px flex-1 bg-foreground/25" />
              <span className="h-2 w-px bg-foreground/40" />
            </div>
          </figure>

          <div className="animate-rise flex flex-col justify-between gap-10 [animation-delay:500ms] lg:col-span-4">
            <div className="flex flex-col gap-8">
              <p className="text-lg leading-relaxed text-pretty">
                Red Gates Design — студия проектирования жилых и коммерческих интерьеров. Мы начинаем с того, как
                пространство будет использоваться, и только затем переходим к тому, как оно будет выглядеть.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Link
                  href="/kontakty#zayavka"
                  className="group inline-flex h-14 items-center justify-center gap-3 bg-primary px-7 font-medium text-primary-foreground transition-colors hover:bg-foreground"
                >
                  Обсудить проект
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/proekty"
                  className="inline-flex h-14 items-center justify-center border border-foreground px-7 font-medium transition-colors hover:bg-foreground hover:text-background"
                >
                  Смотреть проекты
                </Link>
              </div>
            </div>

            <nav aria-label="Направления" className="border-t">
              <ul>
                {services.map((s) => (
                  <li key={s.slug} className="border-b">
                    <Link
                      href={`/uslugi/${s.slug}`}
                      className="group flex items-center justify-between py-4 transition-colors hover:text-primary"
                    >
                      <span>{s.data.shortTitle}</span>
                      <ArrowUpRight
                        className="size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </Container>
    </section>
  )
}
