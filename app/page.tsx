import { ContactSection } from '@/components/contact-section'
import { FaqSection } from '@/components/faq-section'
import { ApproachSection } from '@/components/home/approach-section'
import { Hero } from '@/components/home/hero'
import { ProcessSection } from '@/components/home/process-section'
import { ProjectsPreview } from '@/components/home/projects-preview'
import { ServicesSection } from '@/components/home/services-section'
import { getFaq, getProjects, getServices, getSiteInfo } from '@/lib/cms'

export default async function HomePage() {
  const [services, projects, faq, site] = await Promise.all([getServices(), getProjects(), getFaq(), getSiteInfo()])

  return (
    <>
      <Hero services={services} />
      <ServicesSection services={services} />
      <ApproachSection />
      <ProcessSection />
      <ProjectsPreview projects={projects} />
      <FaqSection items={faq} />
      <ContactSection site={site} />
    </>
  )
}
