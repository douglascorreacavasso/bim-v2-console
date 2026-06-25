import { createFileRoute } from '@tanstack/react-router'
import { AgentDetailPage } from '@/components/cyber/AgentDetailPage'
import { getAgentById, specialistAgents } from '@/lib/agents.tsx'

export const Route = createFileRoute('/_app/agents/python')({
  head: () => ({ meta: [{ title: 'Python Coder · BIM v2' }] }),
  component: PythonAgent,
})

function PythonAgent() {
  const agent = getAgentById('python')!
  const related = specialistAgents.filter((a) => a.id !== agent.id).slice(0, 3)
  return (
    <AgentDetailPage
      agent={agent}
      related={related}
      bootLog={[
        { prompt: '$', text: `bim agent ${agent.id} --model ${agent.model}` },
        { text: '→ loading tools · venv, pip, jupyter, openpyxl, pandas, torch', tone: 'muted' },
        { text: '→ system prompt loaded from ~/.bim/agents/python.md', tone: 'muted' },
        { text: '→ ready · python 3.11 · cuda enabled', tone: 'success' },
      ]}
    />
  )
}
