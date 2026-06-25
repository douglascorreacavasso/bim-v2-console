import { createFileRoute, Outlet } from '@tanstack/react-router'
import { CyberShell } from '@/components/cyber/CyberShell'

/**
 * Pathless layout — every page under `src/routes/_app/` renders inside
 * the CyberShell (sidebar + status strip). The bare `src/routes/index.tsx`
 * home has been moved to `src/routes/_app/index.tsx` so the console
 * loads with the JARVIS-style chrome from first paint.
 */
export const Route = createFileRoute('/_app')({
  component: AppLayout,
})

function AppLayout() {
  return (
    <CyberShell>
      <Outlet />
    </CyberShell>
  )
}
