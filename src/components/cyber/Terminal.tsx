import * as React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface TerminalProps {
  lines: Array<{ prompt?: string; text: string; tone?: 'info' | 'success' | 'warn' | 'muted' }>
  title?: string
  className?: string
}

const toneClass: Record<NonNullable<TerminalProps['lines'][number]['tone']>, string> = {
  info: 'text-foreground',
  success: 'text-emerald-300',
  warn: 'text-amber-300',
  muted: 'text-muted-foreground',
}

/**
 * Terminal — animated typewriter console block.
 * Each line is revealed in sequence with a soft caret.
 */
export function Terminal({ lines, title = 'bim@v2 ~ console', className }: TerminalProps) {
  const [shown, setShown] = React.useState(0)

  React.useEffect(() => {
    if (shown >= lines.length) return
    const t = setTimeout(() => setShown((s) => s + 1), 380)
    return () => clearTimeout(t)
  }, [shown, lines.length])

  return (
    <div className={cn('overflow-hidden rounded-xl border border-border/60 bg-card/60 backdrop-blur-xl shadow-card', className)}>
      <div className="flex items-center gap-2 border-b border-border/60 bg-background/40 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {title}
        </span>
      </div>
      <div className="relative h-72 overflow-y-auto px-4 py-3 font-mono text-[12.5px] leading-relaxed">
        <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay pointer-events-none" />
        <div className="relative space-y-1">
          {lines.slice(0, shown).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-start gap-2"
            >
              {line.prompt && (
                <span className="select-none text-primary">{line.prompt}</span>
              )}
              <span className={cn('whitespace-pre-wrap', toneClass[line.tone ?? 'info'])}>
                {line.text}
              </span>
            </motion.div>
          ))}
          {shown < lines.length && (
            <span className="inline-block h-4 w-2 translate-y-0.5 bg-primary animate-pulse" />
          )}
        </div>
      </div>
    </div>
  )
}
