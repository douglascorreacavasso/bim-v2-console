import { createFileRoute } from '@tanstack/react-router'
import { AgentDetailPage } from '@/components/cyber/AgentDetailPage'
import { getAgentById, specialistAgents } from '@/lib/agents.tsx'

export const Route = createFileRoute('/_app/agents/photo')({
  head: () => ({ meta: [{ title: 'Photo Lab · BIM v2' }] }),
  component: PhotoAgent,
})

function PhotoAgent() {
  const agent = getAgentById('photo')!
  const related = specialistAgents.filter((a) => a.id !== agent.id).slice(0, 3)
  return (
    <AgentDetailPage
      agent={agent}
      related={related}
      bootLog={[
        { prompt: '$', text: `bim agent ${agent.id} --model ${agent.model}` },
        { text: '→ connecting comfyui · :8188', tone: 'muted' },
        { text: '→ models loaded · sdxl · flux · controlnet · 4x-ultrasharp', tone: 'success' },
      ]}
    />
  )
}
