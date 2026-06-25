import { createFileRoute } from '@tanstack/react-router'
import { AgentDetailPage } from '@/components/cyber/AgentDetailPage'
import { getAgentById, specialistAgents } from '@/lib/agents.tsx'

export const Route = createFileRoute('/_app/agents/excel')({
  head: () => ({ meta: [{ title: 'Excel Analyst · BIM v2' }] }),
  component: ExcelAgent,
})

function ExcelAgent() {
  const agent = getAgentById('excel')!
  const related = specialistAgents.filter((a) => a.id !== agent.id).slice(0, 3)
  return (
    <AgentDetailPage
      agent={agent}
      related={related}
      bootLog={[
        { prompt: '$', text: `bim agent ${agent.id} --model ${agent.model}` },
        { text: '→ loading excel stack · openpyxl · pandas · xlwings · formulas', tone: 'muted' },
        { text: '→ ready · .xlsx / .xlsm / .csv', tone: 'success' },
      ]}
    />
  )
}
