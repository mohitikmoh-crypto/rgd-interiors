import { Container, Eyebrow } from '@/components/site/section-heading'
import { processSteps } from '@/lib/content'

export function ProcessSection() {
  return (
    <section aria-labelledby="process-title" className="bg-ink py-20 text-ink-foreground md:py-32">
      <Container>
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="flex flex-col gap-5 md:col-span-7">
            <Eyebrow className="text-ink-foreground/60">Процесс</Eyebrow>
            <h2
              id="process-title"
              className="text-3xl font-medium leading-[1.05] tracking-tight text-balance md:text-5xl"
            >
              От обмера до авторского надзора
            </h2>
          </div>
          <p className="leading-relaxed text-ink-foreground/70 text-pretty md:col-span-4 md:col-start-9">
            Каждый этап заканчивается согласованным результатом. Вы видите, за что платите, и в любой момент понимаете,
            на какой стадии находится проект.
          </p>
        </div>

        <ol className="mt-16 grid gap-px bg-ink-foreground/15 sm:grid-cols-2 lg:mt-24 lg:grid-cols-5">
          {processSteps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-6 bg-ink p-6 pb-10 lg:min-h-80">
              <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
              <div className="mt-auto flex flex-col gap-3">
                <h3 className="text-xl font-medium tracking-tight">{step.title}</h3>
                <p className="text-sm leading-relaxed text-ink-foreground/70">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
