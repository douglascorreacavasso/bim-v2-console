import { createFileRoute, Link } from '@tanstack/react-router'
import { AgentCard } from '@/components/cyber/AgentCard'
import { reasoningAgents, specialistAgents } from '@/lib/agents.tsx'
import { Tabs, TabsList, TabsTrigger, TabsContent, Button } from '@blinkdotnew/ui'
import { ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/_app/agents/')({
  head: () => ({
    meta: [
      { title: 'Agents · BIM v2' },
      { name: 'description', content: 'Catalogue of every specialist agent in BIM v2 — reasoning backbone and media, productivity and creative specialists.' },
    ],
  }),
  component: AgentsIndex,
})

function AgentsIndex() {
  return (
    <div className="relative mx-auto max-w-[1400px] px-6 py-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[300px] bg-glow-cyan opacity-50" />

      <header className="relative">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-primary">
          ▌ agent registry
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
          Sete agentes, dois modelos, zero nuvem.
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Cada agente é um system prompt, um conjunto de ferramentas e um modelo Ollama pré-aquecido. Você pode editar qualquer um deles direto no console.
        </p>
      </header>

      <Tabs defaultValue="all" className="relative mt-10">
        <TabsList className="border border-border/60 bg-card/60 backdrop-blur">
          <TabsTrigger value="all">All · {specialistAgents.length + reasoningAgents.length}</TabsTrigger>
          <TabsTrigger value="reasoning">Reasoning · {reasoningAgents.length}</TabsTrigger>
          <TabsTrigger value="specialists">Specialists · {specialistAgents.length}</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-8">
          <Section title="Reasoning backbone">
            <div className="grid gap-4 md:grid-cols-2">
              {reasoningAgents.map((a, i) => (
                <AgentCard key={a.id} {...a} index={i} href={a.href} />
              ))}
            </div>
          </Section>

          <Section title="Specialists">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {specialistAgents.map((a, i) => (
                <AgentCard key={a.id} {...a} index={i} href={a.href} />
              ))}
            </div>
          </Section>
        </TabsContent>

        <TabsContent value="reasoning" className="mt-8">
          <div className="grid gap-4 md:grid-cols-2">
            {reasoningAgents.map((a, i) => (
              <AgentCard key={a.id} {...a} index={i} href={a.href} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="specialists" className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {specialistAgents.map((a, i) => (
              <AgentCard key={a.id} {...a} index={i} href={a.href} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-14 flex items-center justify-between rounded-xl border border-border/60 bg-card/60 px-6 py-5 backdrop-blur-xl">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">
            ▌ system prompt
          </p>
          <p className="mt-1 text-sm text-foreground">
            Quer ajustar um agente? Cada um tem um system prompt editável em <code className="text-primary">~/.bim/agents/&lt;id&gt;.md</code>.
          </p>
        </div>
        <Button asChild variant="outline" className="border-primary/40">
          <Link to="/launcher">
            Launcher <ArrowRight className="ml-1 h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        ▌ {title}
      </h2>
      {children}
    </section>
  )
}
