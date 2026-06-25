import * as React from 'react'
import { motion } from 'framer-motion'
import { Badge } from '@blinkdotnew/ui'
import { cn } from '@/lib/utils'
import { ArrowUpRight, CircleDot } from 'lucide-react'

export type AgentStatus = 'online' | 'idle' | 'training' | 'offline'

export interface AgentCardProps {
  id: string
  name: string
  role: string
  description: string
  icon: React.ReactNode
  status?: AgentStatus
  capabilities?: string[]
  model?: string
  color?: 'cyan' | 'violet' | 'green' | 'orange' | 'pink'
  href?: string
  index?: number
  className?: string
}

const colorMap: Record<NonNullable<AgentCardProps['color']>, { ring: string; glow: string; chip: string; accent: string }> = {
  cyan: {
    ring: 'from-primary/40 via-primary/10 to-transparent',
    glow: 'shadow-[0_0_28px_-6px_hsl(188_86%_53%/0.55)]',
    chip: 'bg-primary/10 text-primary border-primary/40',
    accent: 'text-primary',
  },
  violet: {
    ring: 'from-accent/40 via-accent/10 to-transparent',
    glow: 'shadow-[0_0_28px_-6px_hsl(262_83%_58%/0.55)]',
    chip: 'bg-accent/10 text-accent border-accent/40',
    accent: 'text-accent',
  },
  green: {
    ring: 'from-emerald-400/40 via-emerald-400/10 to-transparent',
    glow: 'shadow-[0_0_28px_-6px_hsl(156_70%_50%/0.55)]',
    chip: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/40',
    accent: 'text-emerald-300',
  },
  orange: {
    ring: 'from-orange-400/40 via-orange-400/10 to-transparent',
    glow: 'shadow-[0_0_28px_-6px_hsl(32_95%_60%/0.55)]',
    chip: 'bg-orange-400/10 text-orange-300 border-orange-400/40',
    accent: 'text-orange-300',
  },
  pink: {
    ring: 'from-pink-400/40 via-pink-400/10 to-transparent',
    glow: 'shadow-[0_0_28px_-6px_hsl(340_82%_60%/0.55)]',
    chip: 'bg-pink-400/10 text-pink-300 border-pink-400/40',
    accent: 'text-pink-300',
  },
}

const statusStyles: Record<AgentStatus, { label: string; color: string; dot: string }> = {
  online: { label: 'ONLINE', color: 'text-emerald-300', dot: 'bg-emerald-400 shadow-[0_0_10px_hsl(156_70%_50%/0.8)]' },
  idle: { label: 'IDLE', color: 'text-amber-300', dot: 'bg-amber-400' },
  training: { label: 'TRAINING', color: 'text-primary', dot: 'bg-primary animate-pulse' },
  offline: { label: 'OFFLINE', color: 'text-muted-foreground', dot: 'bg-muted-foreground/50' },
}

export function AgentCard({
  name,
  role,
  description,
  icon,
  status = 'online',
  capabilities = [],
  model,
  color = 'cyan',
  href,
  index = 0,
  className,
}: AgentCardProps) {
  const c = colorMap[color]
  const s = statusStyles[status]
  const Wrapper: React.ElementType = href ? motion.a : motion.div
  const wrapperProps = href ? { href } : {}

  return (
    <Wrapper
      {...(wrapperProps as Record<string, unknown>)}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: 'easeOut' }}
      whileHover={{ y: -3 }}
      className={cn(
        'group relative block overflow-hidden rounded-xl border border-border/60 bg-card/60 p-5 backdrop-blur-xl transition-all',
        'hover:border-primary/40 hover:bg-card/80',
        c.glow,
        className,
      )}
    >
      {/* Gradient corner */}
      <div className={cn('pointer-events-none absolute -inset-px rounded-[inherit] bg-gradient-to-br opacity-60', c.ring)} />

      {/* Scanline */}
      <div className="pointer-events-none absolute inset-0 scanline opacity-30" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className={cn('grid h-11 w-11 place-items-center rounded-lg border bg-background/60', c.chip)}>
            {icon}
          </div>
          <div className="min-w-0">
            <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
              {name}
            </h3>
            <p className={cn('mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em]', c.accent)}>
              {role}
            </p>
          </div>
        </div>
        {href && (
          <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        )}
      </div>

      <p className="relative mt-4 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>

      {capabilities.length > 0 && (
        <div className="relative mt-4 flex flex-wrap gap-1.5">
          {capabilities.slice(0, 4).map((cap) => (
            <Badge
              key={cap}
              variant="outline"
              className="border-border/70 bg-background/40 px-1.5 py-0 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
            >
              {cap}
            </Badge>
          ))}
        </div>
      )}

      <div className="relative mt-5 flex items-center justify-between border-t border-border/50 pt-3 font-mono text-[10px] uppercase tracking-[0.18em]">
        <div className={cn('flex items-center gap-1.5', s.color)}>
          <CircleDot className={cn('h-2.5 w-2.5 rounded-full', s.dot)} />
          {s.label}
        </div>
        {model && <span className="text-muted-foreground/80">{model}</span>}
      </div>
    </Wrapper>
  )
}
