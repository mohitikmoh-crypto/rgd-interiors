import Image from 'next/image'
import { principles } from '@/lib/content'
import { Container, Eyebrow } from '@/components/site/section-heading'

export function ApproachSection() {
  return (
    <section aria-labelledby="approach-title" className="border-b py-20 md:py-32">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <Eyebrow>Подход</Eyebrow>
          <h2 id="approach-title" className="text-3xl font-medium leading-[1.05] tracking-tight text-balance md:text-5xl">
            Интерьер — это инженерная задача с эстетическим ответом
          </h2>
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <Image
              src="/images/projects/audit-space.png"
              alt="Чертёж планировки с пометками красным карандашом и лазерный дальномер"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <ul className="grid gap-px self-end bg-border sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          {principles.map((p) => (
            <li key={p.title} className="flex flex-col gap-4 bg-background p-6 pt-10 md:p-8 md:pt-14">
              <span aria-hidden="true" className="h-6 w-1 bg-primary" />
              <h3 className="text-xl font-medium tracking-tight">{p.title}</h3>
              <p className="leading-relaxed text-muted-foreground text-pretty">{p.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
