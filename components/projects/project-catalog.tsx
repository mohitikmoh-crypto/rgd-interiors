'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import type { Project } from '@/lib/cms'
import { type ProjectCategory, projectCategories } from '@/lib/project-categories'
import { cn } from '@/lib/utils'
import { ProjectCard } from './project-card'

type Filter = 'all' | ProjectCategory

export function ProjectCatalog({ projects }: { projects: Project[] }) {
  const router = useRouter()
  const params = useSearchParams()
  const raw = params.get('kategoriya')
  const active: Filter = raw && raw in projectCategories ? (raw as ProjectCategory) : 'all'

  const filters: { value: Filter; label: string; count: number }[] = [
    { value: 'all', label: 'Все', count: projects.length },
    ...(Object.keys(projectCategories) as ProjectCategory[]).map((key) => ({
      value: key,
      label: projectCategories[key].label,
      count: projects.filter((p) => p.data.category === key).length,
    })),
  ]

  const visible = active === 'all' ? projects : projects.filter((p) => p.data.category === active)

  const select = (value: Filter) => {
    const url = value === 'all' ? '/proekty' : `/proekty?kategoriya=${value}`
    router.replace(url, { scroll: false })
  }

  return (
    <div className="flex flex-col gap-12">
      <div role="group" aria-label="Фильтр по категориям" className="flex flex-wrap gap-2 border-b pb-6">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={active === f.value}
            onClick={() => select(f.value)}
            className={cn(
              'inline-flex h-11 items-center gap-2.5 border px-5 text-sm transition-colors',
              active === f.value
                ? 'border-foreground bg-foreground text-background'
                : 'border-border hover:border-foreground',
            )}
          >
            {f.label}
            <span
              className={cn(
                'font-mono text-xs',
                active === f.value ? 'text-background/60' : 'text-muted-foreground',
              )}
            >
              {f.count}
            </span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Показано проектов: {visible.length}
      </p>

      {visible.length > 0 ? (
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <ProjectCard key={p.slug} project={p} priority={i < 3} />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-muted-foreground">В этой категории пока нет проектов.</p>
      )}
    </div>
  )
}
