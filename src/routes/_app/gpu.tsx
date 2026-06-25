import { createFileRoute } from '@tanstack/react-router'
import { SystemPage, MiniSparkline, useSystemMetrics, SYSTEM_ICONS } from '@/components/cyber/SystemPage'
import { Badge } from '@blinkdotnew/ui'
import { Cpu } from 'lucide-react'

export const Route = createFileRoute('/_app/gpu')({
  head: () => ({ meta: [{ title: 'GPU Cluster · BIM v2' }] }),
  component: GpuPage,
})

function GpuPage() {
  const vram = useSystemMetrics(7)
  const temp = useSystemMetrics(8)

  return (
    <SystemPage
      kicker="gpu cluster"
      title="Sua GPU, dividida entre os agentes."
      description="Cada agente consome um pedaço da VRAM via Ollama ou ComfyUI. CUDA + CDI dão a visibilidade abaixo."
      accent="violet"
      metrics={[
        { label: 'VRAM', value: '11.8', unit: '/ 16 GB', hint: '3 modelos carregados', icon: <SYSTEM_ICONS.MemoryStick className="h-3.5 w-3.5" />, fillPercent: 74 },
        { label: 'Temperature', value: '68', unit: '°C', hint: 'fan curve · balanced', icon: <SYSTEM_ICONS.Activity className="h-3.5 w-3.5" />, fillPercent: 68 },
        { label: 'CUDA cores', value: '92', unit: '% busy', hint: 'matmul + attention', icon: <Cpu className="h-3.5 w-3.5" />, fillPercent: 92 },
        { label: 'PDU', value: '210', unit: 'W', hint: 'sustained load', icon: <SYSTEM_ICONS.Server className="h-3.5 w-3.5" />, fillPercent: 56 },
      ]}
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border/60 bg-card/60 p-5 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">
              ▌ vram · live
            </span>
            <Badge variant="outline" className="border-accent/40 bg-accent/5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              cuda 12.4
            </Badge>
          </div>
          <MiniSparkline values={vram} stroke="hsl(262 83% 58%)" fill="hsl(262 83% 58% / 0.12)" height={120} />
        </div>

        <div className="rounded-xl border border-border/60 bg-card/60 p-5 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">
              ▌ temperature · live
            </span>
            <Badge variant="outline" className="border-emerald-400/40 bg-emerald-400/5 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
              healthy
            </Badge>
          </div>
          <MiniSparkline values={temp} stroke="hsl(156 70% 55%)" fill="hsl(156 70% 55% / 0.12)" height={120} />
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-border/60 bg-card/60 backdrop-blur-xl">
        <div className="border-b border-border/60 px-5 py-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            ▌ allocated models
          </p>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-background/40 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-2.5 text-left font-medium">Model</th>
              <th className="px-5 py-2.5 text-left font-medium">Quant</th>
              <th className="px-5 py-2.5 text-right font-medium">VRAM</th>
              <th className="px-5 py-2.5 text-right font-medium">Active agents</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60 font-mono text-[12px]">
            {[
              { m: 'llama3.1:70b', q: 'Q4_K_M', v: '38 GB*', a: 'orion · excel · word' },
              { m: 'llama3.1:8b', q: 'Q8_0', v: '9.2 GB', a: 'echo' },
              { m: 'codellama:34b', q: 'Q5_K_M', v: '22 GB', a: 'python' },
              { m: 'qwen2.5-coder:32b', q: 'Q5_K_M', v: '21 GB', a: 'js · games' },
            ].map((row) => (
              <tr key={row.m} className="text-foreground/90">
                <td className="px-5 py-2.5 text-primary">{row.m}</td>
                <td className="px-5 py-2.5 text-muted-foreground">{row.q}</td>
                <td className="px-5 py-2.5 text-right tabular-nums">{row.v}</td>
                <td className="px-5 py-2.5 text-right text-muted-foreground">{row.a}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="border-t border-border/60 px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
          * estimated · only the active agent keeps weights in VRAM at a time
        </p>
      </div>
    </SystemPage>
  )
}
