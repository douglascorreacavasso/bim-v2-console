import { createFileRoute } from '@tanstack/react-router'
import { SystemPage, SYSTEM_ICONS } from '@/components/cyber/SystemPage'
import { ArrowRight, Cpu, Bot, Server, Container, FileCheck2 } from 'lucide-react'

export const Route = createFileRoute('/_app/pipeline')({
  head: () => ({ meta: [{ title: 'Pipeline · BIM v2' }] }),
  component: PipelinePage,
})

interface Node {
  id: string
  label: string
  detail: string
  icon: React.ReactNode
  accent: 'cyan' | 'violet' | 'green' | 'orange'
}

const NODES: Node[] = [
  { id: 'voice', label: 'Voice / text', detail: 'browser @ localhost:3000', icon: <FileCheck2 className="h-4 w-4" />, accent: 'cyan' },
  { id: 'orion', label: 'Orion (70B)', detail: 'plan · decompose · route', icon: <Cpu className="h-4 w-4" />, accent: 'cyan' },
  { id: 'echo', label: 'Echo (8B)', detail: 'fast inline reply', icon: <Bot className="h-4 w-4" />, accent: 'violet' },
  { id: 'router', label: 'Agent router', detail: 'picks specialist', icon: <Server className="h-4 w-4" />, accent: 'violet' },
  { id: 'specialist', label: 'Specialist agent', detail: 'python · js · excel · word · games · video · photo', icon: <Bot className="h-4 w-4" />, accent: 'green' },
  { id: 'tools', label: 'Tools', detail: 'venv · node · comfyui · openpyxl · python-docx', icon: <Container className="h-4 w-4" />, accent: 'orange' },
  { id: 'review', label: 'Echo review', detail: 'validate · summarise', icon: <Bot className="h-4 w-4" />, accent: 'cyan' },
]

function PipelinePage() {
  return (
    <SystemPage
      kicker="pipeline"
      title="Da sua voz ao arquivo final."
      description="Como o BIM v2 processa uma tarefa em camadas. Tudo local, cada etapa pode ser inspecionada."
      accent="green"
      metrics={[
        { label: 'Avg latency', value: '1.8', unit: 's', hint: 'echo first reply', icon: <SYSTEM_ICONS.Activity className="h-3.5 w-3.5" />, fillPercent: 38 },
        { label: 'Plan depth', value: '4.2', unit: 'steps', hint: 'orion decompose', icon: <SYSTEM_ICONS.Cpu className="h-3.5 w-3.5" />, fillPercent: 64 },
        { label: 'Tools loaded', value: '12', unit: 'of 18', hint: 'lazy-loaded', icon: <SYSTEM_ICONS.Server className="h-3.5 w-3.5" />, fillPercent: 66 },
        { label: 'Upstream', value: '0', unit: 'KB', hint: 'local-only', icon: <SYSTEM_ICONS.Network className="h-3.5 w-3.5" />, fillPercent: 0 },
      ]}
    >
      <div className="relative overflow-hidden rounded-xl border border-border/60 bg-card/60 p-6 backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        <div className="relative grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {NODES.map((node, i) => (
            <PipelineNode key={node.id} node={node} index={i} />
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-border/60 bg-card/60 backdrop-blur-xl">
        <div className="border-b border-border/60 px-5 py-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            ▌ execution log
          </p>
        </div>
        <div className="divide-y divide-border/60 font-mono text-[12px]">
          {[
            { t: '17:48:21', m: 'orion', msg: 'decomposed task into 4 steps', tone: 'cyan' },
            { t: '17:48:22', m: 'router', msg: '→ python specialist (codellama:34b)', tone: 'cyan' },
            { t: '17:48:23', m: 'python', msg: 'created venv at .bim/cache/py-9af23', tone: 'green' },
            { t: '17:48:24', m: 'python', msg: 'pip install pandas openpyxl · done', tone: 'green' },
            { t: '17:48:31', m: 'python', msg: 'wrote /out/summary.xlsx · 124 KB', tone: 'green' },
            { t: '17:48:32', m: 'echo', msg: 'review ok · returning to user', tone: 'cyan' },
          ].map((row, i) => (
            <div key={i} className="flex items-start gap-4 px-5 py-2.5">
              <span className="shrink-0 text-muted-foreground">{row.t}</span>
              <span
                className={`shrink-0 font-semibold uppercase tracking-[0.18em] ${
                  row.tone === 'green' ? 'text-emerald-300' : 'text-primary'
                }`}
              >
                {row.m}
              </span>
              <span className="text-foreground/90">{row.msg}</span>
            </div>
          ))}
        </div>
      </div>
    </SystemPage>
  )
}

const nodeAccents: Record<Node['accent'], { chip: string; ring: string; text: string }> = {
  cyan: {
    chip: 'border-primary/40 bg-primary/5 text-primary',
    ring: 'from-primary/40 via-primary/10',
    text: 'text-primary',
  },
  violet: {
    chip: 'border-accent/40 bg-accent/5 text-accent',
    ring: 'from-accent/40 via-accent/10',
    text: 'text-accent',
  },
  green: {
    chip: 'border-emerald-400/40 bg-emerald-400/5 text-emerald-300',
    ring: 'from-emerald-400/40 via-emerald-400/10',
    text: 'text-emerald-300',
  },
  orange: {
    chip: 'border-orange-400/40 bg-orange-400/5 text-orange-300',
    ring: 'from-orange-400/40 via-orange-400/10',
    text: 'text-orange-300',
  },
}

function PipelineNode({ node, index }: { node: Node; index: number }) {
  const c = nodeAccents[node.accent]
  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-xl border border-border/60 bg-background/40 p-4 backdrop-blur">
        <div className={`pointer-events-none absolute -inset-px rounded-[inherit] bg-gradient-to-br ${c.ring} to-transparent opacity-60`} />
        <div className="relative flex items-start justify-between">
          <div className={`grid h-9 w-9 place-items-center rounded-md border bg-background/60 ${c.chip}`}>
            {node.icon}
          </div>
          <span className={`font-mono text-[10.5px] uppercase tracking-[0.22em] ${c.text}`}>
            step {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <h3 className="relative mt-3 text-[14px] font-semibold tracking-tight">{node.label}</h3>
        <p className="relative mt-1 text-xs text-muted-foreground">{node.detail}</p>
      </div>
      {index < NODES.length - 1 && (
        <ArrowRight className="absolute -right-2 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-muted-foreground xl:block" />
      )}
    </div>
  )
}
