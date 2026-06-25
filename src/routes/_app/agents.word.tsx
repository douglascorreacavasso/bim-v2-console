import { createFileRoute } from '@tanstack/react-router'
import { AgentDetailPage } from '@/components/cyber/AgentDetailPage'
import { getAgentById, specialistAgents } from '@/lib/agents.tsx'

export const Route = createFileRoute('/_app/agents/word')({
  head: () => ({ meta: [{ title: 'Word Writer · BIM v2' }] }),
  component: WordAgent,
})

function WordAgent() {
  const agent = getAgentById('word')!
  const related = specialistAgents.filter((a) => a.id !== agent.id).slice(0, 3)
  return (
    <AgentDetailPage
      agent={agent}
      related={related}
      bootLog={[
        { prompt: '$', text: `bim agent ${agent.id} --model ${agent.model}` },
        { text: '→ loading docx stack · python-docx · pandoc · pypdf', tone: 'muted' },
        { text: '→ ready · styles preserved · TOC generation enabled', tone: 'success' },
      ]}
    />
  )
}
