import * as React from 'react'
import { motion } from 'framer-motion'
import { Link } from '@tanstack/react-router'
import { Button, Badge } from '@blinkdotnew/ui'
import {
  ArrowLeft,
  Copy,
  Check,
  Terminal as TerminalIcon,
  Wrench,
  FileCode2,
  Sparkles,
  ChevronRight,
} from 'lucide-react'
import type { AgentDef } from '@/lib/agents.tsx'
import { Terminal } from '@/components/cyber/Terminal'
import { cn } from '@/lib/utils'

interface AgentDetailPageProps {
  agent: AgentDef
  /** Optional list of related specialist agents shown at the bottom. */
  related?: AgentDef[]
  /** Boot log lines for the terminal widget. */
  bootLog?: Array<{ prompt?: string; text: string; tone?: 'info' | 'success' | 'warn' | 'muted' }>
}

const colorText: Record<AgentDef['color'], string> = {
  cyan: 'text-primary',
  violet: 'text-accent',
  green: 'text-emerald-300',
  orange: 'text-orange-300',
  pink: 'text-pink-300',
}

const colorBorder: Record<AgentDef['color'], string> = {
  cyan: 'border-primary/40',
  violet: 'border-accent/40',
  green: 'border-emerald-400/40',
  orange: 'border-orange-400/40',
  pink: 'border-pink-400/40',
}

export function AgentDetailPage({ agent, related = [], bootLog }: AgentDetailPageProps) {
  const [copied, setCopied] = React.useState(false)
  const [sampleIdx, setSampleIdx] = React.useState(0)
  const [promptValue, setPromptValue] = React.useState(
    agent.samples?.[0]?.prompt ?? '',
  )

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(agent.systemPromptPreview)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard may be blocked — fail silently */
    }
  }

  const samples = agent.samples ?? []
  const activeSample = samples[sampleIdx]

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-glow-cyan opacity-40" />

      <div className="relative mx-auto max-w-[1400px] px-6 pt-8 pb-16">
        {/* Breadcrumb */}
        <Link
          to="/agents"
          className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground transition hover:text-primary"
        >
          <ArrowLeft className="h-3 w-3" />
          back to roster
        </Link>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-6 grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-center"
        >
          <div>
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  'grid h-14 w-14 place-items-center rounded-xl border bg-background/60 shadow-card',
                  colorBorder[agent.color],
                )}
              >
                <span className={colorText[agent.color]}>{agent.icon}</span>
              </div>
              <div>
                <p className={cn('font-mono text-[10.5px] uppercase tracking-[0.22em]', colorText[agent.color])}>
                  {agent.role}
                </p>
                <h1 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">
                  {agent.name}
                </h1>
              </div>
            </div>

            <p className="mt-5 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground">
              {agent.longDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="border-border bg-card/60 font-mono text-[10px] uppercase tracking-[0.18em]">
                model · {agent.model}
              </Badge>
              <Badge variant="outline" className="border-border bg-card/60 font-mono text-[10px] uppercase tracking-[0.18em]">
                category · {agent.category}
              </Badge>
              <Badge variant="outline" className="border-emerald-400/40 bg-emerald-400/5 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
                <span className="mr-1 h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_hsl(156_70%_50%/0.8)]" />
                {agent.status}
              </Badge>
            </div>
          </div>

          {/* Quick command */}
          <div className="relative overflow-hidden rounded-xl border border-border/60 bg-card/60 p-5 backdrop-blur-xl shadow-card">
            <div className="pointer-events-none absolute inset-0 scanline opacity-30" />
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">
              ▌ launch command
            </p>
            <p className="mt-2 text-sm text-foreground">
              Roda este agente direto no terminal ou via launcher.
            </p>
            <pre className="mt-4 overflow-x-auto rounded-lg border border-border/60 bg-background/60 px-3 py-3 font-mono text-[12px] leading-relaxed text-primary">
              <code>{`bim agent ${agent.id} \\
  --model ${agent.model} \\
  --system ~/.bim/agents/${agent.id}.md`}</code>
            </pre>
            <div className="mt-4 flex gap-2">
              <Button size="sm" className="shadow-cyan">
                <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                Open in launcher
              </Button>
              <Button asChild size="sm" variant="outline" className="border-border bg-background/40">
                <Link to="/launcher">
                  Ver launcher <ChevronRight className="ml-0.5 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.header>

        {/* Body grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          {/* System prompt + samples */}
          <div className="space-y-6">
            {/* System prompt */}
            <section className="overflow-hidden rounded-xl border border-border/60 bg-card/60 backdrop-blur-xl shadow-card">
              <header className="flex items-center justify-between border-b border-border/60 px-5 py-3">
                <div className="flex items-center gap-2">
                  <FileCode2 className="h-3.5 w-3.5 text-primary" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    system prompt · preview
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyPrompt}
                  className="h-7 px-2 text-[11px] text-muted-foreground hover:text-primary"
                >
                  {copied ? (
                    <>
                      <Check className="mr-1 h-3 w-3" />
                      copied
                    </>
                  ) : (
                    <>
                      <Copy className="mr-1 h-3 w-3" />
                      copy
                    </>
                  )}
                </Button>
              </header>
              <pre className="px-5 py-4 font-mono text-[12.5px] leading-relaxed text-foreground">
                <code>{agent.systemPromptPreview}</code>
              </pre>
            </section>

            {/* Sample prompts */}
            {samples.length > 0 && (
              <section className="rounded-xl border border-border/60 bg-card/60 p-5 backdrop-blur-xl shadow-card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-accent" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                      sample prompts
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">
                    {sampleIdx + 1} / {samples.length}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {samples.map((s, i) => (
                    <button
                      key={s.label}
                      onClick={() => {
                        setSampleIdx(i)
                        setPromptValue(s.prompt)
                      }}
                      className={cn(
                        'rounded-md border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.18em] transition',
                        i === sampleIdx
                          ? 'border-primary/50 bg-primary/10 text-primary'
                          : 'border-border bg-background/40 text-muted-foreground hover:border-primary/30 hover:text-foreground',
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <textarea
                  value={promptValue}
                  onChange={(e) => setPromptValue(e.target.value)}
                  rows={4}
                  className="mt-4 w-full resize-none rounded-lg border border-border/60 bg-background/60 px-3 py-2.5 font-mono text-[12.5px] leading-relaxed text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:outline-none focus:ring-1 focus:ring-primary/40"
                  placeholder="Type your prompt here — will be sent to this agent."
                />

                <div className="mt-3 flex items-center justify-between">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">
                    model · {agent.model}
                  </span>
                  <Button size="sm" className="shadow-cyan">
                    Send to {agent.name}
                    <ChevronRight className="ml-0.5 h-3.5 w-3.5" />
                  </Button>
                </div>
              </section>
            )}
          </div>

          {/* Capabilities + boot log */}
          <aside className="space-y-6">
            <section className="rounded-xl border border-border/60 bg-card/60 p-5 backdrop-blur-xl shadow-card">
              <div className="flex items-center gap-2">
                <Wrench className="h-3.5 w-3.5 text-primary" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  capabilities
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {agent.capabilities.map((cap) => (
                  <Badge
                    key={cap}
                    variant="outline"
                    className="border-border/70 bg-background/40 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground"
                  >
                    {cap}
                  </Badge>
                ))}
              </div>

              <div className="mt-5 border-t border-border/60 pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>category</span>
                  <span className="text-foreground">{agent.category}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span>model</span>
                  <span className="text-foreground">{agent.model}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span>status</span>
                  <span className={agent.status === 'online' ? 'text-emerald-300' : 'text-amber-300'}>
                    {agent.status}
                  </span>
                </div>
              </div>
            </section>

            {bootLog && bootLog.length > 0 && (
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <TerminalIcon className="h-3.5 w-3.5 text-primary" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    boot log
                  </span>
                </div>
                <Terminal title={`bim@${agent.id} · boot`} lines={bootLog} />
              </div>
            )}
          </aside>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              ▌ related agents
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to={r.href}
                  className="group flex items-start gap-3 rounded-xl border border-border/60 bg-card/60 p-4 backdrop-blur-xl transition hover:border-primary/40 hover:bg-card/80"
                >
                  <div className={cn('grid h-9 w-9 place-items-center rounded-md border bg-background/60', colorBorder[r.color])}>
                    <span className={colorText[r.color]}>{r.icon}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-foreground">{r.name}</div>
                    <div className="text-xs text-muted-foreground line-clamp-2">{r.description}</div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
