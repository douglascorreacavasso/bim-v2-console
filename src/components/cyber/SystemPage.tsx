import * as React from 'react'
import { motion } from 'framer-motion'
import { Badge } from '@blinkdotnew/ui'
import { Activity, Cpu, MemoryStick, Network, Server, HardDrive } from 'lucide-react'

interface MetricTileProps {
  label: string
  value: string
  unit?: string
  icon: React.ReactNode
  hint?: string
  accent?: 'cyan' | 'violet' | 'green' | 'orange'
  fillPercent?: number
}

const accentClass: Record<NonNullable<MetricTileProps['accent']>, string> = {
  cyan: 'from-primary/30 via-primary/5 to-transparent text-primary',
  violet: 'from-accent/30 via-accent/5 to-transparent text-accent',
  green: 'from-emerald-400/30 via-emerald-400/5 to-transparent text-emerald-300',
  orange: 'from-orange-400/30 via-orange-400/5 to-transparent text-orange-300',
}

export function MetricTile({
  label,
  value,
  unit,
  icon,
  hint,
  accent = 'cyan',
  fillPercent,
}: MetricTileProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border/60 bg-card/60 p-4 backdrop-blur-xl shadow-card">
      <div className={`pointer-events-none absolute -inset-px rounded-[inherit] bg-gradient-to-br opacity-70 ${accentClass[accent]}`} />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">
            {label}
          </span>
          <span className="text-muted-foreground">{icon}</span>
        </div>
        <div className="mt-2 flex items-baseline gap-1.5">
          <span className="text-2xl font-semibold tabular-nums text-foreground">{value}</span>
          {unit && <span className="text-xs text-muted-foreground">{unit}</span>}
        </div>
        {hint && (
          <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            {hint}
          </div>
        )}
        {typeof fillPercent === 'number' && (
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-border/60">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, Math.max(0, fillPercent))}%` }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-primary to-accent"
            />
          </div>
        )}
      </div>
    </div>
  )
}

export interface SystemPageProps {
  title: string
  kicker: string
  description: string
  metrics: MetricTileProps[]
  /** Optional additional section content (charts, logs, etc.) */
  children?: React.ReactNode
  accent?: 'cyan' | 'violet' | 'green' | 'orange'
}

const accentBadge: Record<NonNullable<SystemPageProps['accent']>, string> = {
  cyan: 'border-primary/40 bg-primary/5 text-primary',
  violet: 'border-accent/40 bg-accent/5 text-accent',
  green: 'border-emerald-400/40 bg-emerald-400/5 text-emerald-300',
  orange: 'border-orange-400/40 bg-orange-400/5 text-orange-300',
}

export function SystemPage({
  title,
  kicker,
  description,
  metrics,
  children,
  accent = 'cyan',
}: SystemPageProps) {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[300px] bg-glow-cyan opacity-40" />
      <div className="relative mx-auto max-w-[1400px] px-6 py-10">
        <header className="flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <Badge variant="outline" className={`font-mono text-[10.5px] uppercase tracking-[0.22em] ${accentBadge[accent]}`}>
              ▌ {kicker}
            </Badge>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{description}</p>
          </div>
          <div className="flex items-center gap-2 rounded-md border border-border/60 bg-card/60 px-3 py-2 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_hsl(156_70%_50%/0.8)]" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">
              live · refreshed every 2s
            </span>
          </div>
        </header>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {metrics.map((m) => (
            <MetricTile key={m.label} {...m} accent={accent} />
          ))}
        </div>

        {children && <div className="mt-10">{children}</div>}
      </div>
    </div>
  )
}

/** A small synthetic live-data generator used by the system pages. */
export function useSystemMetrics(seed: number, count = 24) {
  const [values, setValues] = React.useState<number[]>(() =>
    Array.from({ length: count }, (_, i) => 50 + Math.sin((i + seed) * 0.6) * 20),
  )

  React.useEffect(() => {
    const id = setInterval(() => {
      setValues((v) => {
        const next = v.slice(1)
        const last = v[v.length - 1] ?? 50
        const target = 40 + Math.sin((Date.now() / 1500) + seed) * 30 + (Math.random() - 0.5) * 8
        next.push(Math.max(0, Math.min(100, Math.round((last * 0.7 + target * 0.3) * 10) / 10)))
        return next
      })
    }, 1800)
    return () => clearInterval(id)
  }, [seed])

  return values
}

/** Tiny SVG line sparkline — keeps the page snappy without a chart lib. */
export function MiniSparkline({
  values,
  stroke = 'hsl(188 86% 53%)',
  fill = 'hsl(188 86% 53% / 0.12)',
  height = 64,
}: {
  values: number[]
  stroke?: string
  fill?: string
  height?: number
}) {
  if (values.length < 2) return null
  const max = Math.max(...values, 100)
  const min = Math.min(...values, 0)
  const range = max - min || 1
  const stepX = 100 / (values.length - 1)
  const pts = values
    .map((v, i) => `${(i * stepX).toFixed(2)},${(100 - ((v - min) / range) * 100).toFixed(2)}`)
    .join(' ')
  const area = `0,100 ${pts} 100,100`
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full" style={{ height }}>
      <polygon points={area} fill={fill} />
      <polyline points={pts} fill="none" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

export const SYSTEM_ICONS = {
  Activity,
  Cpu,
  MemoryStick,
  Network,
  Server,
  HardDrive,
}
