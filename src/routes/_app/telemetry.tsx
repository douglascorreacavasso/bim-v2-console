import { createFileRoute } from '@tanstack/react-router'
import { SystemPage, MiniSparkline, useSystemMetrics, SYSTEM_ICONS } from '@/components/cyber/SystemPage'

export const Route = createFileRoute('/_app/telemetry')({
  head: () => ({ meta: [{ title: 'Telemetry · BIM v2' }] }),
  component: Telemetry,
})

function Telemetry() {
  const cpu = useSystemMetrics(1)
  const gpu = useSystemMetrics(2)
  const ram = useSystemMetrics(3)
  const net = useSystemMetrics(4)

  return (
    <SystemPage
      kicker="telemetry"
      title="Tudo que roda na sua máquina, em uma tela."
      description="Métricas locais do Ollama, Open WebUI, Podman e ComfyUI. Nenhum dado sai do seu PC."
      accent="cyan"
      metrics={[
        { label: 'CPU', value: '32', unit: '%', hint: 'ollama · open-webui · comfyui', icon: <SYSTEM_ICONS.Cpu className="h-3.5 w-3.5" />, fillPercent: 32 },
        { label: 'GPU', value: '78', unit: '%', hint: 'cuda · 16 GB · 70B quantised', icon: <SYSTEM_ICONS.Activity className="h-3.5 w-3.5" />, fillPercent: 78 },
        { label: 'RAM', value: '9.4', unit: '/ 32 GB', hint: 'podman vm · 6 GB', icon: <SYSTEM_ICONS.MemoryStick className="h-3.5 w-3.5" />, fillPercent: 29 },
        { label: 'NET', value: '0.6', unit: 'MB/s', hint: 'local-only · 0 KB upstream', icon: <SYSTEM_ICONS.Network className="h-3.5 w-3.5" />, fillPercent: 12 },
      ]}
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SparkCard title="CPU · 5 min" values={cpu} />
        <SparkCard title="GPU · 5 min" values={gpu} accent="violet" />
        <SparkCard title="RAM · 5 min" values={ram} accent="green" />
        <SparkCard title="NET · 5 min" values={net} accent="orange" />
      </div>
    </SystemPage>
  )
}

function SparkCard({
  title,
  values,
  accent = 'cyan',
}: {
  title: string
  values: number[]
  accent?: 'cyan' | 'violet' | 'green' | 'orange'
}) {
  const stroke = {
    cyan: 'hsl(188 86% 53%)',
    violet: 'hsl(262 83% 58%)',
    green: 'hsl(156 70% 55%)',
    orange: 'hsl(32 95% 60%)',
  }[accent]
  const fill = {
    cyan: 'hsl(188 86% 53% / 0.12)',
    violet: 'hsl(262 83% 58% / 0.12)',
    green: 'hsl(156 70% 55% / 0.12)',
    orange: 'hsl(32 95% 60% / 0.12)',
  }[accent]
  return (
    <div className="rounded-xl border border-border/60 bg-card/60 p-4 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">
          {title}
        </span>
        <span className="font-mono text-[10.5px] tabular-nums text-muted-foreground">
          {values[values.length - 1]?.toFixed(0)}%
        </span>
      </div>
      <div className="mt-3">
        <MiniSparkline values={values} stroke={stroke} fill={fill} />
      </div>
    </div>
  )
}
