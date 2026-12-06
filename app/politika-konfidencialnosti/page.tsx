import type { Metadata } from 'next'
import { PageIntro } from '@/components/site/page-intro'
import { Container } from '@/components/site/section-heading'
import { getSiteInfo } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Политика обработки персональных данных',
  alternates: { canonical: '/politika-konfidencialnosti' },
}

export default async function PrivacyPage() {
  const site = await getSiteInfo()
  const operator = site.legalName ?? 'Red Gates Design'
  return (
    <>
      <PageIntro eyebrow="Документ" title="Политика обработки персональных данных" breadcrumbs={[{ label: 'Политика' }]} />
      <section className="py-16 md:py-24">
        <Container>
          <div className="rgd-prose max-w-3xl">
            <p>
              Настоящая политика определяет порядок обработки персональных данных пользователей сайта rgd-interiors.ru
              в соответствии с Федеральным законом № 152-ФЗ «О персональных данных». Оператор — {operator}.
            </p>
            <h2>Какие данные мы получаем</h2>
            <p>
              Имя, номер телефона, адрес электронной почты, сведения об объекте и иная информация, которую вы указываете
              в форме заявки.
            </p>
            <h2>Цели обработки</h2>
            <p>
              Данные используются исключительно для связи с вами по вашему обращению, подготовки предложения и
              заключения договора. Мы не передаём данные третьим лицам, кроме случаев, предусмотренных законом.
            </p>
            <h2>Срок хранения и отзыв согласия</h2>
            <p>
              Данные хранятся до достижения целей обработки или до отзыва согласия. Чтобы отозвать согласие или
              запросить удаление данных, напишите на <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
            <h2>Защита данных</h2>
            <p>
              Оператор принимает необходимые организационные и технические меры для защиты персональных данных от
              неправомерного доступа, изменения и распространения.
            </p>
          </div>
        </Container>
      </section>
    </>
  )
}
