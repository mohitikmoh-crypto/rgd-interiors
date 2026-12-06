import Link from 'next/link'
import { GateMark } from '@/components/site/logo'
import { Container } from '@/components/site/section-heading'

export default function NotFound() {
  return (
    <section className="blueprint-grid border-b">
      <Container className="flex min-h-[70vh] flex-col items-start justify-center gap-8 py-24">
        <GateMark className="h-16 w-14 text-primary" />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Ошибка 404</p>
        <h1 className="max-w-xl text-4xl font-medium tracking-tight text-balance md:text-6xl">
          Этого помещения нет на плане
        </h1>
        <Link
          href="/"
          className="inline-flex h-12 items-center bg-foreground px-6 text-sm font-medium text-background hover:bg-primary"
        >
          На главную
        </Link>
      </Container>
    </section>
  )
}
