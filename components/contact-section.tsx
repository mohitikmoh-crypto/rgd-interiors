import type { SiteInfo } from '@/lib/cms'
import { LeadForm } from '@/components/lead-form'
import { GateMark } from '@/components/site/logo'
import { Container, Eyebrow } from '@/components/site/section-heading'

export function ContactSection({
  site,
  defaultService,
  headingLevel = 'h2',
  title = 'Расскажите о своём пространстве',
}: {
  site: SiteInfo
  defaultService?: string
  headingLevel?: 'h1' | 'h2'
  title?: string
}) {
  const Heading = headingLevel
  return (
    <section id="zayavka" aria-labelledby="contact-title" className="py-20 md:py-32">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <Eyebrow>Заявка</Eyebrow>
          <Heading
            id="contact-title"
            className="text-3xl font-medium leading-[1.05] tracking-tight text-balance md:text-5xl"
          >
            {title}
          </Heading>
          <p className="max-w-md leading-relaxed text-muted-foreground text-pretty">
            Оставьте заявку — мы уточним задачу, ответим на вопросы и предложим состав работ. Консультация ни к чему
            не обязывает.
          </p>

          <dl className="mt-4 flex flex-col border-t">
            <div className="flex flex-col gap-1 border-b py-5">
              <dt className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">Почта</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="text-lg transition-colors hover:text-primary">
                  {site.email}
                </a>
              </dd>
            </div>
            {site.phone && (
              <div className="flex flex-col gap-1 border-b py-5">
                <dt className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">Телефон</dt>
                <dd>
                  <a
                    href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}
                    className="text-lg transition-colors hover:text-primary"
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>
            )}
            {(site.telegram || site.whatsapp) && (
              <div className="flex flex-col gap-1 border-b py-5">
                <dt className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">Мессенджеры</dt>
                <dd className="flex gap-6 text-lg">
                  {site.telegram && (
                    <a href={site.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                      Telegram
                    </a>
                  )}
                  {site.whatsapp && (
                    <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                      WhatsApp
                    </a>
                  )}
                </dd>
              </div>
            )}
            {(site.city || site.address) && (
              <div className="flex flex-col gap-1 border-b py-5">
                <dt className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">Адрес</dt>
                <dd className="text-lg">{[site.city, site.address].filter(Boolean).join(', ')}</dd>
              </div>
            )}
            {site.workingHours && (
              <div className="flex flex-col gap-1 border-b py-5">
                <dt className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">Время работы</dt>
                <dd className="text-lg">{site.workingHours}</dd>
              </div>
            )}
          </dl>
        </div>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <GateMark className="absolute -top-2 right-0 hidden h-10 w-8 text-primary lg:block" />
          <LeadForm defaultService={defaultService} />
        </div>
      </Container>
    </section>
  )
}
