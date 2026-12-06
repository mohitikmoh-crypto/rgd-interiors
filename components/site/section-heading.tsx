import { cn } from '@/lib/utils'

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground',
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-primary" />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Tag = 'h2',
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  as?: 'h1' | 'h2'
  className?: string
}) {
  return (
    <div className={cn('grid gap-6 md:grid-cols-12 md:items-end', className)}>
      <div className="flex flex-col gap-5 md:col-span-7">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Tag className="text-3xl font-medium leading-[1.05] tracking-tight text-balance md:text-5xl">{title}</Tag>
      </div>
      {description && (
        <p className="leading-relaxed text-muted-foreground text-pretty md:col-span-4 md:col-start-9">{description}</p>
      )}
    </div>
  )
}

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1440px] px-5 md:px-10', className)}>{children}</div>
}
