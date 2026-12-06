export type ProjectCategory = 'residential' | 'commercial' | 'audit'

export const projectCategories: Record<ProjectCategory, { label: string; serviceSlug: string }> = {
  residential: { label: 'Жилые', serviceSlug: 'zhilye' },
  commercial: { label: 'Коммерческие', serviceSlug: 'kommercheskie' },
  audit: { label: 'Аудит', serviceSlug: 'audit' },
}
