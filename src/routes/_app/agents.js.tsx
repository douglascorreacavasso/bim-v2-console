import { createFileRoute } from '@tanstack/react-router'
import { AgentDetailPage } from '@/components/cyber/AgentDetailPage'
import { getAgentById, specialistAgents } from '@/lib/agents.tsx'

export const Route = createFileRoute('/_app/agents/js')({
  head: () => ({ meta: [{ title: 'JS / TS Builder · BIM v2' }] }),
  component: JsAgent,
})

function JsAgent() {
  const agent = getAgentById('js')!
  const related = specialistAgents.filter((a) => a.id !== agent.id).slice(0, 3)
  return (
    <AgentDetailPage
      agent={agent}
      related={related}
      bootLog={[
        { prompt: '$', text: `bim agent ${agent.id} --model ${agent.model}` },
        { text: '→ loading toolchain · node 20 · bun 1.1 · vite · tsc strict', tone: 'muted' },
        { text: '→ ready · typescript · es2024 target', tone: 'success' },
      ]}
    />
  )
}
