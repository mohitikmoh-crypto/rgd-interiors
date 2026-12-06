import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export type ProjectCategory = 'residential' | 'commercial' | 'audit'

export const projectCategories: Record<
  ProjectCategory,
  { label: string; serviceSlug: string }
> = {
  residential: { label: 'Жилые', serviceSlug: 'zhilye' },
  commercial: { label: 'Коммерческие', serviceSlug: 'kommercheskie' },
  audit: { label: 'Аудит', serviceSlug: 'audit' },
}

export async function getServices() {
  const services = await cms.getEntries('services')
  return services.sort((a, b) => a.data.order - b.data.order)
}

export async function getService(slug: string) {
  return cms.getEntry('services', slug)
}

export async function getProjects() {
  const projects = await cms.getEntries('projects')
  return projects
    .filter((p) => p.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
}

export async function getProject(slug: string) {
  const project = await cms.getEntry('projects', slug)
  if (!project || project.data.status !== 'published') return null
  return project
}

export async function getFaq() {
  const items = await cms.getEntries('faq')
  return items.sort((a, b) => a.data.order - b.data.order)
}

export async function getSiteInfo() {
  const site = await cms.getEntry('site', 'main')
  if (!site) throw new Error('Missing .v0-cms/site/main.md')
  return site.data
}

export type Service = Awaited<ReturnType<typeof getServices>>[number]
export type Project = Awaited<ReturnType<typeof getProjects>>[number]
export type SiteInfo = Awaited<ReturnType<typeof getSiteInfo>>
