import * as React from 'react'
import { motion } from 'framer-motion'
import {
  AppShell,
  AppShellSidebar,
  AppShellMain,
  MobileSidebarTrigger,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarItem,
  SidebarSeparator,
  Button,
  Badge,
} from '@blinkdotnew/ui'
import { Link, useRouterState } from '@tanstack/react-router'
import {
  LayoutDashboard,
  Cpu,
  Terminal,
  Gamepad2,
  FileSpreadsheet,
  FileText,
  Code2,
  Image as ImageIcon,
  Video,
  Rocket,
  Power,
  Activity,
  CircleDot,
  Zap,
  Network,
  Server,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * CyberShell — JARVIS-inspired app shell.
 * - Vertical icon rail (always visible)
 * - Expandable command sidebar with agent list + status
 * - Top status strip with boot diagnostics
 */
export function CyberShell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  return (
    <AppShell>
      <AppShellSidebar className="shrink-0">
        <Sidebar collapsible="icon" className="h-full border-r border-border bg-sidebar/70 backdrop-blur-xl">
          {/* Brand block */}
          <SidebarHeader className="px-3 pt-4 pb-3">
            <Link to="/" className="group flex items-center gap-3">
              <div className="relative h-9 w-9 rounded-md border border-primary/40 bg-gradient-to-br from-primary/20 to-accent/10 grid place-items-center shadow-[0_0_24px_-6px_hsl(188_86%_53%/0.55)]">
                <Cpu className="h-5 w-5 text-primary" />
                <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-primary animate-pulse-ring" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-semibold tracking-[0.18em] text-foreground text-[15px]">
                  BIM <span className="text-primary">v2</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Console
                </span>
              </div>
            </Link>
          </SidebarHeader>

          <SidebarSeparator className="bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <SidebarContent className="px-2 py-3">
            <SidebarGroup>
              <SidebarGroupLabel className="px-2 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                Operations
              </SidebarGroupLabel>
              <SidebarItem
                icon={<LayoutDashboard className="h-4 w-4" />}
                label="Console"
                href="/"
                active={pathname === '/'}
              />
              <SidebarItem
                icon={<Terminal className="h-4 w-4" />}
                label="Agents"
                href="/agents"
                active={pathname.startsWith('/agents')}
              />
              <SidebarItem
                icon={<Rocket className="h-4 w-4" />}
                label="Launcher"
                href="/launcher"
                active={pathname.startsWith('/launcher')}
              />
            </SidebarGroup>

            <SidebarSeparator className="my-3 bg-border/50" />

            <SidebarGroup>
              <SidebarGroupLabel className="px-2 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                Specialist agents
              </SidebarGroupLabel>
              <SidebarItem
                icon={<Code2 className="h-4 w-4" />}
                label="Python Coder"
                href="/agents/python"
                active={pathname === '/agents/python'}
              />
              <SidebarItem
                icon={<Code2 className="h-4 w-4" />}
                label="JS / TS Builder"
                href="/agents/js"
                active={pathname === '/agents/js'}
              />
              <SidebarItem
                icon={<FileSpreadsheet className="h-4 w-4" />}
                label="Excel Analyst"
                href="/agents/excel"
                active={pathname === '/agents/excel'}
              />
              <SidebarItem
                icon={<FileText className="h-4 w-4" />}
                label="Word Writer"
                href="/agents/word"
                active={pathname === '/agents/word'}
              />
              <SidebarItem
                icon={<Gamepad2 className="h-4 w-4" />}
                label="Game Forge"
                href="/agents/games"
                active={pathname === '/agents/games'}
              />
              <SidebarItem
                icon={<Video className="h-4 w-4" />}
                label="Video Studio"
                href="/agents/video"
                active={pathname === '/agents/video'}
              />
              <SidebarItem
                icon={<ImageIcon className="h-4 w-4" />}
                label="Photo Lab"
                href="/agents/photo"
                active={pathname === '/agents/photo'}
              />
            </SidebarGroup>

            <SidebarSeparator className="my-3 bg-border/50" />

            <SidebarGroup>
              <SidebarGroupLabel className="px-2 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                System
              </SidebarGroupLabel>
              <SidebarItem icon={<Activity className="h-4 w-4" />} label="Telemetry" href="/telemetry" active={pathname === '/telemetry'} />
              <SidebarItem icon={<Server className="h-4 w-4" />} label="GPU Cluster" href="/gpu" active={pathname === '/gpu'} />
              <SidebarItem icon={<Network className="h-4 w-4" />} label="Pipeline" href="/pipeline" active={pathname === '/pipeline'} />
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-border/60 bg-gradient-to-b from-transparent to-background/40 px-3 py-3">
            <div className="flex items-center justify-between gap-2 rounded-md border border-border/70 bg-background/40 px-2.5 py-2">
              <div className="flex items-center gap-2">
                <CircleDot className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
                <span className="text-[11px] font-medium tracking-wide text-muted-foreground">
                  LOCAL · ONLINE
                </span>
              </div>
              <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-[10px]">
                <Zap className="h-3 w-3" />
                v2.0
              </Badge>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="mt-2 w-full justify-start gap-2 text-muted-foreground hover:text-foreground"
              asChild
            >
              <Link to="/">
                <Power className="h-4 w-4" />
                <span>Boot sequence</span>
              </Link>
            </Button>
          </SidebarFooter>
        </Sidebar>
      </AppShellSidebar>

      <AppShellMain className="bg-background">
        {/* Mobile header */}
        <div className="md:hidden sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border/60 bg-background/80 px-4 backdrop-blur-xl">
          <MobileSidebarTrigger />
          <span className="font-semibold tracking-[0.18em]">
            BIM <span className="text-primary">v2</span>
          </span>
        </div>

        {/* Top status strip — appears on every page */}
        <StatusStrip />

        <motion.main
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className={cn('flex-1')}
        >
          {children}
        </motion.main>
      </AppShellMain>
    </AppShell>
  )
}

function StatusStrip() {
  return (
    <div className="sticky top-0 md:top-0 z-20 hidden md:flex h-9 items-center justify-between gap-4 border-b border-border/60 bg-background/60 px-6 backdrop-blur-xl">
      <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_hsl(156_70%_50%/0.8)]" />
          core online
        </span>
        <span className="hidden lg:inline">llm-router · 2 models</span>
        <span className="hidden lg:inline">7 agents</span>
        <span className="hidden xl:inline">local-only · no telemetry</span>
      </div>
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        <span className="hidden md:inline">gpu · cuda</span>
        <span>cpu · 32%</span>
        <span className="text-primary">ram · 9.4 / 32 GB</span>
      </div>
    </div>
  )
}
