import Link from 'next/link'
import type { SiteInfo } from '@/lib/cms'
import { navigation, siteConfig } from '@/lib/site'
import { RgdMark } from './logo'

export function SiteFooter({
  site,
  services,
}: {
  site: SiteInfo
  services: { slug: string; title: string }[]
}) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-10 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="flex flex-col gap-6 md:col-span-5">
            <RgdMark className="h-10 text-primary" title="RGD" />
            <p className="max-w-sm text-2xl leading-snug tracking-tight text-balance">
              {siteConfig.tagline}.
            </p>
          </div>

          <nav aria-label="Услуги" className="md:col-span-2">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-ink-foreground/50">Услуги</p>
            <ul className="flex flex-col gap-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/uslugi/${s.slug}`} className="transition-colors hover:text-primary">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Разделы" className="md:col-span-2">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-ink-foreground/50">Разделы</p>
            <ul className="flex flex-col gap-3 text-sm">
              {navigation.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition-colors hover:text-primary">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-ink-foreground/50">Связь</p>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-primary">
                  {site.email}
                </a>
              </li>
              {site.phone && (
                <li>
                  <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} className="transition-colors hover:text-primary">
                    {site.phone}
                  </a>
                </li>
              )}
              {site.telegram && (
                <li>
                  <a href={site.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    Telegram
                  </a>
                </li>
              )}
              {site.whatsapp && (
                <li>
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    WhatsApp
                  </a>
                </li>
              )}
              {site.address && <li className="text-ink-foreground/70">{site.address}</li>}
              {site.workingHours && <li className="text-ink-foreground/70">{site.workingHours}</li>}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-ink-foreground/15 pt-6 font-mono text-xs text-ink-foreground/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName ?? siteConfig.name}
          </p>
          <Link href="/politika-konfidencialnosti" className="transition-colors hover:text-ink-foreground">
            Политика обработки персональных данных
          </Link>
          <p>rgd-interiors.ru</p>
        </div>
      </div>
    </footer>
  )
}
