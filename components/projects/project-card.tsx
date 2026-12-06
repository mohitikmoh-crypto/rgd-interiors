import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/cms'
import { projectCategories } from '@/lib/project-categories'

export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  const { data, slug, title } = project
  return (
    <article className="group relative flex flex-col gap-5">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <Image
          src={data.cover}
          alt={data.coverAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 left-4 bg-background/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em]">
          {projectCategories[data.category].label}
        </span>
        {data.isDemo && (
          <span className="absolute top-4 right-4 bg-foreground/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-background">
            Демо
          </span>
        )}
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-lg font-medium tracking-tight">
            <Link href={`/proekty/${slug}`} className="after:absolute after:inset-0">
              {title}
            </Link>
          </h3>
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
            {[data.objectType, data.area].filter(Boolean).join(' · ')}
          </p>
        </div>
        <ArrowUpRight
          className="mt-1 size-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
          aria-hidden="true"
        />
      </div>
    </article>
  )
}
