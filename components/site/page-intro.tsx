import Link from 'next/link'
import { Container, Eyebrow } from './section-heading'

export function PageIntro({
  eyebrow,
  title,
  lead,
  breadcrumbs,
}: {
  eyebrow: string
  title: string
  lead?: string
  breadcrumbs: { href?: string; label: string }[]
}) {
  return (
    <section className="blueprint-grid relative border-b">
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-background/70 to-background" />
      <Container className="relative flex flex-col gap-8 pt-10 pb-16 md:pt-14 md:pb-24">
        <nav aria-label="Хлебные крошки">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-foreground">
                Главная
              </Link>
            </li>
            {breadcrumbs.map((b) => (
              <li key={b.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {b.href ? (
                  <Link href={b.href} className="hover:text-foreground">
                    {b.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-foreground">
                    {b.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="flex flex-col gap-6">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="max-w-[20ch] text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-balance md:text-7xl">
            {title}
          </h1>
          {lead && <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">{lead}</p>}
        </div>
      </Container>
    </section>
  )
}
