import { createFileRoute } from '@tanstack/react-router'
import { AgentDetailPage } from '@/components/cyber/AgentDetailPage'
import { getAgentById, specialistAgents } from '@/lib/agents.tsx'

export const Route = createFileRoute('/_app/agents/video')({
  head: () => ({ meta: [{ title: 'Video Studio · BIM v2' }] }),
  component: VideoAgent,
})

function VideoAgent() {
  const agent = getAgentById('video')!
  const related = specialistAgents.filter((a) => a.id !== agent.id).slice(0, 3)
  return (
    <AgentDetailPage
      agent={agent}
      related={related}
      bootLog={[
        { prompt: '$', text: `bim agent ${agent.id} --model ${agent.model}` },
        { text: '→ connecting comfyui · :8188', tone: 'muted' },
        { text: '→ models loaded · wan2.1 · hunyuan · ltx-video · animatediff-sdxl', tone: 'success' },
      ]}
    />
  )
}
