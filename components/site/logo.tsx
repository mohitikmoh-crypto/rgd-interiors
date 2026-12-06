import Link from 'next/link'
import { cn } from '@/lib/utils'
import { RGD_MARK_PATH } from './rgd-mark-path'

export function RgdMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="15 11 998 181"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={cn('h-6 w-auto', className)}
    >
      <path d={RGD_MARK_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn('group inline-flex items-center gap-3', className)}
      aria-label="Red Gates Design — на главную"
    >
      <RgdMark className="h-6 text-foreground transition-colors duration-300 group-hover:text-primary" />
      <span className="hidden border-l border-border pl-3 font-mono text-[10px] uppercase leading-tight tracking-[0.24em] text-muted-foreground sm:block">
        Red Gates
        <br />
        Design
      </span>
    </Link>
  )
}
