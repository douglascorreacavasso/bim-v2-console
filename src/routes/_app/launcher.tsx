import * as React from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Button, Badge } from '@blinkdotnew/ui'
import {
  Download,
  Container,
  ChevronRight,
  Power,
  Cpu,
  FileCode2,
  Server,
} from 'lucide-react'
import { ScriptCard } from '@/components/cyber/ScriptCard'
import {
  SCRIPTS,
  LAUNCHER_STEPS,
  downloadScript,
  copyScript,
  filterScripts,
} from '@/lib/launcher-scripts.tsx'

export const Route = createFileRoute('/_app/launcher')({
  head: () => ({
    meta: [
      { title: 'Launcher · BIM v2' },
      {
        name: 'description',
        content:
          'Download .bat / .exe launcher scripts for BIM v2 — Ollama, Podman, Open WebUI and every specialist agent.',
      },
    ],
  }),
  component: LauncherPage,
})

function LauncherPage() {
  const [copiedId, setCopiedId] = React.useState<string | null>(null)

  const handleCopy = async (id: string, content: string) => {
    const ok = await copyScript(content)
    if (ok) {
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 1400)
    }
  }

  const core = filterScripts('core')
  const agents = filterScripts('agent')
  const media = filterScripts('media')

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[300px] bg-glow-cyan opacity-40" />

      <div className="relative mx-auto max-w-[1400px] px-6 py-10">
        <header>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-primary">
            ▌ local launcher
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
            Baixe o <span className="text-primary text-cyan-glow">.bat</span>, clique, use.
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Cada botão abaixo gera um script pronto pra Windows. Salva na sua pasta de preferência,
            dá dois cliques e o BIM v2 cuida do resto — Podman, Ollama, Open WebUI, agente.
          </p>
        </header>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {LAUNCHER_STEPS.map((s) => (
            <div
              key={s.n}
              className="rounded-xl border border-border/60 bg-card/60 p-5 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                  {s.n}
                </span>
                <span className="text-muted-foreground">{s.icon}</span>
              </div>
              <h3 className="mt-3 text-[15px] font-semibold tracking-tight">{s.t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>

        <Section title="Core launcher" tag={`${core.length} scripts`} icon={<Cpu className="h-3.5 w-3.5" />}>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {core.map((s, i) => (
              <ScriptCard
                key={s.id}
                script={s}
                index={i}
                onCopy={handleCopy}
                onDownload={downloadScript}
                copied={copiedId === s.id}
              />
            ))}
          </div>
        </Section>

        <Section
          title="Agent launchers"
          tag={`${agents.length} agents · one-click`}
          icon={<FileCode2 className="h-3.5 w-3.5" />}
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {agents.map((s, i) => (
              <ScriptCard
                key={s.id}
                script={s}
                index={i}
                onCopy={handleCopy}
                onDownload={downloadScript}
                copied={copiedId === s.id}
              />
            ))}
          </div>
        </Section>

        <Section
          title="Media agents"
          tag="ComfyUI required"
          icon={<Container className="h-3.5 w-3.5" />}
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {media.map((s, i) => (
              <ScriptCard
                key={s.id}
                script={s}
                index={i}
                onCopy={handleCopy}
                onDownload={downloadScript}
                copied={copiedId === s.id}
              />
            ))}
          </div>
        </Section>

        <Section
          title="Build a .exe (optional)"
          tag="ps2exe · single file"
          icon={<Power className="h-3.5 w-3.5" />}
        >
          <div className="overflow-hidden rounded-xl border border-border/60 bg-card/60 backdrop-blur-xl shadow-card">
            <div className="border-b border-border/60 px-5 py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                ▌ converter
              </p>
              <p className="mt-1 text-sm text-foreground">
                Quer um <span className="text-primary">BIM_v2_start.exe</span> em vez de .bat? Instale o
                módulo <code className="text-primary">ps2exe</code> do PowerShell e converta qualquer script acima com o comando abaixo.
              </p>
            </div>
            <pre className="overflow-x-auto bg-background/40 px-5 py-4 font-mono text-[12.5px] leading-relaxed text-primary">
              <code>{`Install-Module ps2exe -Scope CurrentUser
Invoke-PS2EXE .\\BIM_v2_start.bat .\\BIM_v2_start.exe -noConsole -title "BIM v2"`}</code>
            </pre>
          </div>
        </Section>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 flex flex-col items-start justify-between gap-4 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 p-6 backdrop-blur-xl md:flex-row md:items-center"
        >
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-primary">
              ▌ primeira execução
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight md:text-2xl">
              Quatro cliques e seu JARVIS local está no ar.
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Start everything → wait for "BIM v2 is online" → abra qualquer agente → converse.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => downloadScript(SCRIPTS[0].filename, SCRIPTS[0].content)}
              size="lg"
              className="shadow-cyan"
            >
              <Download className="mr-2 h-4 w-4" />
              Baixar Start everything
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary/40 bg-background/40">
              <Link to="/agents">
                Ver agentes <ChevronRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function Section({
  title,
  tag,
  icon,
  children,
}: {
  title: string
  tag: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="mt-14">
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          <span className="text-primary">▌</span>
          {title}
        </h2>
        <Badge variant="outline" className="border-border bg-card/60 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          {icon}
          {tag}
        </Badge>
      </div>
      {children}
    </section>
  )
}
