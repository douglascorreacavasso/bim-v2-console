import { createFileRoute } from '@tanstack/react-router'
import { AgentDetailPage } from '@/components/cyber/AgentDetailPage'
import { getAgentById, specialistAgents } from '@/lib/agents.tsx'

export const Route = createFileRoute('/_app/agents/games')({
  head: () => ({ meta: [{ title: 'Game Forge · BIM v2' }] }),
  component: GamesAgent,
})

function GamesAgent() {
  const agent = getAgentById('games')!
  const related = specialistAgents.filter((a) => a.id !== agent.id).slice(0, 3)
  return (
    <AgentDetailPage
      agent={agent}
      related={related}
      bootLog={[
        { prompt: '$', text: `bim agent ${agent.id} --model ${agent.model}` },
        { text: '→ loading game engines · godot 4 · unity 2023 · bevy · pygame', tone: 'muted' },
        { text: '→ ready · gdscript · c# · rust', tone: 'success' },
      ]}
    />
  )
}
