import Link from 'next/link'
import { cn } from '@/lib/utils'

export function GateMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 28" aria-hidden="true" className={cn('h-7 w-6', className)}>
      <path d="M2 28V2h20v26h-5V7H7v21H2Z" fill="currentColor" />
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
      <GateMark className="text-primary transition-transform duration-500 group-hover:scale-y-110" />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight">Red Gates Design</span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Interiors · RGD
        </span>
      </span>
    </Link>
  )
}
