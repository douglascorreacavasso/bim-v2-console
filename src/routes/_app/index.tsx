import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import {
  Button,
  Badge,
} from '@blinkdotnew/ui'
import {
  ArrowRight,
  Cpu,
  Terminal as TerminalIcon,
  Rocket,
  Sparkles,
  Zap,
  Shield,
  Bot,
} from 'lucide-react'
import { HologramOrb } from '@/components/cyber/HologramOrb'
import { AgentCard } from '@/components/cyber/AgentCard'
import { Terminal } from '@/components/cyber/Terminal'
import { specialistAgents, reasoningAgents } from '@/lib/agents.tsx'

export const Route = createFileRoute('/_app/')({
  head: () => ({
    meta: [
      { title: 'BIM v2 · Console' },
      { name: 'description', content: 'Cyber-premium local desktop console — multi-model LLM agents for Python, JS, Excel, Word, gaming, video and photo. Launch with .bat or .exe.' },
    ],
  }),
  component: ConsoleHome,
})

function ConsoleHome() {
  return (
    <div className="relative">
      {/* Backdrop glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-60" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-glow-cyan" />

      <section className="relative mx-auto max-w-[1400px] px-6 pt-10 pb-12 md:pt-16 md:pb-20">
        <div className="grid gap-10 md:grid-cols-[1.15fr_1fr] md:items-center">
          {/* Left — manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/5 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.22em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              bim v2 · local-first · powered by podman + ollama
            </div>

            <h1 className="mt-6 text-balance font-semibold leading-[1.02] tracking-tight text-[clamp(2.4rem,5.4vw,4.2rem)]">
              Sua suíte de IA
              <span className="block">
                <span className="text-primary text-cyan-glow">JARVIS</span>
                <span className="text-muted-foreground/70"> no seu PC.</span>
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-pretty text-[15.5px] leading-relaxed text-muted-foreground">
              Dois modelos LLM, sete agentes especialistas pré-configurados e
              um launcher local para Python, JS, Excel, Word, jogos, vídeo e
              foto. Tudo roda na sua GPU, sem nuvem, sem telemetry, sem
              assinatura — basta clicar no <code className="rounded bg-card/70 px-1.5 py-0.5 text-primary">.bat</code> e usar.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="rounded-md shadow-cyan">
                <Link to="/launcher">
                  <Rocket className="mr-2 h-4 w-4" />
                  Open launcher
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-md border-primary/40 bg-background/40 hover:bg-primary/5">
                <Link to="/agents">
                  <Bot className="mr-2 h-4 w-4" />
                  Browse agents
                </Link>
              </Button>
            </div>

            <div className="mt-8 grid max-w-lg grid-cols-3 gap-3">
              {[
                { label: 'LLM models', value: '2', icon: <Cpu className="h-3.5 w-3.5" /> },
                { label: 'Specialists', value: '7', icon: <Sparkles className="h-3.5 w-3.5" /> },
                { label: 'Cloud calls', value: '0', icon: <Shield className="h-3.5 w-3.5" /> },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-border/60 bg-card/50 px-3 py-2.5 backdrop-blur"
                >
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    {stat.icon}
                    {stat.label}
                  </div>
                  <div className="mt-1 text-2xl font-semibold tabular-nums text-primary text-cyan-glow">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — hologram + status */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card/40 p-6 backdrop-blur-xl shadow-card">
              <div className="pointer-events-none absolute inset-0 scanline opacity-50" />
              <div className="pointer-events-none absolute -inset-1 rounded-[inherit] bg-gradient-to-br from-primary/15 via-transparent to-accent/15" />

              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-emerald-400/40 bg-emerald-400/5 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
                    <span className="mr-1 h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_hsl(156_70%_50%/0.8)]" />
                    core · online
                  </Badge>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  HUD · 01
                </span>
              </div>

              <HologramOrb />

              <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em]">
                <div className="rounded-md border border-border/60 bg-background/40 px-2 py-1.5">
                  <div className="text-muted-foreground">model</div>
                  <div className="text-foreground">llama3.1:70b</div>
                </div>
                <div className="rounded-md border border-border/60 bg-background/40 px-2 py-1.5">
                  <div className="text-muted-foreground">router</div>
                  <div className="text-primary">dual · 8B / 70B</div>
                </div>
                <div className="rounded-md border border-border/60 bg-background/40 px-2 py-1.5">
                  <div className="text-muted-foreground">runtime</div>
                  <div className="text-foreground">ollama · podman</div>
                </div>
              </div>
            </div>

            {/* Floating chips */}
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -right-3 top-6 hidden md:flex items-center gap-2 rounded-md border border-accent/40 bg-card/80 px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-accent shadow-[0_0_24px_-6px_hsl(262_83%_58%/0.55)] animate-float"
            >
              <Zap className="h-3 w-3" />
              gpu cuda · 16GB
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -left-3 bottom-6 hidden md:flex items-center gap-2 rounded-md border border-primary/40 bg-card/80 px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-primary shadow-[0_0_24px_-6px_hsl(188_86%_53%/0.55)] animate-float"
              style={{ animationDelay: '1.2s' }}
            >
              <TerminalIcon className="h-3 w-3" />
              webui · :3000
            </motion.div>
          </motion.div>
        </div>

        {/* Marquee — installed capabilities */}
        <div className="mt-14 overflow-hidden rounded-md border border-border/60 bg-card/40 py-2">
          <div className="flex w-max animate-marquee gap-10 px-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            {Array.from({ length: 2 }).flatMap((_, k) =>
              [
                'python 3.11',
                'node 20',
                'ollama',
                'open-webui',
                'comfyui',
                'stable-diffusion xl',
                'flux',
                'wan 2.1',
                'pandas',
                'polars',
                'scikit-learn',
                'pytorch',
                'openpyxl',
                'python-docx',
                'godot 4',
                'unity 2023',
                'bevy',
                'playwright',
                'vite',
                'next.js',
                'fastapi',
              ].map((t, i) => (
                <span key={`${k}-${i}`} className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-primary/70" />
                  {t}
                </span>
              )),
            )}
          </div>
        </div>
      </section>

      {/* Reasoning backbone */}
      <section className="relative mx-auto max-w-[1400px] px-6 pb-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-primary">
              ▌ reasoning backbone
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">
              Dois modelos, um cérebro.
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              <span className="text-foreground">Orion</span> planeja e revisa com 70B de contexto.
              <span className="ml-1 text-foreground">Echo</span> responde em milissegundos com 8B. Você fala, o roteador escolhe.
            </p>
          </div>
          <Button asChild variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
            <Link to="/agents">
              Ver detalhes <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {reasoningAgents.map((agent, i) => (
            <AgentCard
              key={agent.id}
              {...agent}
              index={i}
              href={agent.href}
            />
          ))}
        </div>
      </section>

      {/* Specialist grid */}
      <section className="relative mx-auto max-w-[1400px] px-6 pb-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-accent">
              ▌ specialist roster
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">
              Sete agentes prontos pra trabalhar.
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              Cada agente já vem com system prompt, ferramentas e amostras. Você só descreve o objetivo.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {specialistAgents.map((agent, i) => (
            <AgentCard key={agent.id} {...agent} index={i} href={agent.href} />
          ))}
        </div>
      </section>

      {/* Terminal + boot sequence */}
      <section className="relative mx-auto max-w-[1400px] px-6 pb-20">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Terminal
            title="bim@v2 · boot sequence"
            lines={[
              { prompt: '$', text: 'podman machine start bim-vm', tone: 'info' },
              { text: '→ starting linux VM (4 cpus · 8GB ram) · cgroup v2 · cdi enabled', tone: 'muted' },
              { prompt: '$', text: 'ollama serve &', tone: 'info' },
              { text: '→ llama3.1:70b · ready   llama3.1:8b · ready   codellama:34b · ready', tone: 'success' },
              { prompt: '$', text: 'podman run -d --name open-webui --device nvidia.com/gpu=all -p 3000:8080 ghcr.io/open-webui/open-webui:cuda', tone: 'info' },
              { text: '→ open-webui · http://localhost:3000', tone: 'success' },
              { prompt: '$', text: 'bim up', tone: 'info' },
              { text: '→ 7 specialists online · orion router armed · ready for input', tone: 'success' },
            ]}
          />

          <div className="relative overflow-hidden rounded-xl border border-border/60 bg-card/60 p-6 backdrop-blur-xl shadow-card">
            <div className="pointer-events-none absolute inset-0 scanline opacity-30" />
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">
              ▌ how a request flows
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">
              De fala natural a arquivos prontos, em quatro passos.
            </h3>

            <ol className="relative mt-5 space-y-4">
              {[
                { n: '01', t: 'Você fala com a Open WebUI', d: 'Texto ou voz. Conecta pela porta 3000, direto no seu PC.' },
                { n: '02', t: 'Orion planeja a tarefa', d: 'O modelo 70B quebra o pedido em passos e escolhe os agentes certos.' },
                { n: '03', t: 'Especialistas executam', d: 'Python, JS, Excel, Word, games, vídeo ou foto recebem o sub-prompt.' },
                { n: '04', t: 'Echo revisa e entrega', d: 'O modelo rápido valida a saída e devolve o resultado final pra você.' },
              ].map((s) => (
                <li key={s.n} className="flex gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                    {s.n}
                  </span>
                  <div>
                    <div className="text-sm font-medium text-foreground">{s.t}</div>
                    <div className="mt-0.5 text-sm text-muted-foreground">{s.d}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  )
}
