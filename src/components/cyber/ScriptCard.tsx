import * as React from 'react'
import { motion } from 'framer-motion'
import { Button } from '@blinkdotnew/ui'
import { Copy, Check, Download, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { LauncherScript } from '@/lib/launcher-scripts.tsx'

interface ScriptCardProps {
  script: LauncherScript
  index: number
  onCopy: (id: string, content: string) => void
  onDownload: (filename: string, content: string) => void
  copied: boolean
}

export function ScriptCard({ script, index, onCopy, onDownload, copied }: ScriptCardProps) {
  const [open, setOpen] = React.useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="group overflow-hidden rounded-xl border border-border/60 bg-card/60 backdrop-blur-xl shadow-card"
    >
      <div className="flex items-start justify-between gap-3 border-b border-border/60 bg-background/30 px-4 py-3">
        <div className="flex items-start gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-md border border-primary/40 bg-primary/5 text-primary">
            {script.icon}
          </div>
          <div className="min-w-0">
            <h3 className="text-[14px] font-semibold tracking-tight">{script.title}</h3>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {script.filename}
            </p>
          </div>
        </div>
      </div>

      <p className="px-4 py-3 text-sm text-muted-foreground">{script.description}</p>

      <div className="border-t border-border/60 bg-background/40 px-4 py-3">
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground transition hover:text-primary"
        >
          {open ? 'hide source' : 'view source'}
          <ChevronRight
            className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-90')}
          />
        </button>
        {open && (
          <pre className="mt-3 max-h-72 overflow-auto rounded-md border border-border/60 bg-background/80 px-3 py-2 font-mono text-[11px] leading-relaxed text-foreground">
            <code>{script.content}</code>
          </pre>
        )}
      </div>

      <div className="flex items-stretch border-t border-border/60">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onCopy(script.id, script.content)}
          className="flex-1 justify-center rounded-none border-r border-border/60 text-muted-foreground hover:bg-primary/5 hover:text-primary"
        >
          {copied ? (
            <>
              <Check className="mr-1.5 h-3.5 w-3.5" />
              copied
            </>
          ) : (
            <>
              <Copy className="mr-1.5 h-3.5 w-3.5" />
              copy
            </>
          )}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDownload(script.filename, script.content)}
          className="flex-1 justify-center rounded-none text-primary hover:bg-primary/5"
        >
          <Download className="mr-1.5 h-3.5 w-3.5" />
          download .bat
        </Button>
      </div>
    </motion.div>
  )
}
