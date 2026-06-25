import * as React from 'react'
import {
  Power,
  FileCode2,
  Container,
  Cpu,
  Server,
  Rocket,
  Terminal,
} from 'lucide-react'

export type ScriptTag = 'core' | 'agent' | 'media'

export interface LauncherScript {
  id: string
  title: string
  description: string
  filename: string
  content: string
  icon: React.ReactNode
  tag: ScriptTag
}

/** All .bat scripts the launcher page can preview / download / copy. */
export const SCRIPTS: LauncherScript[] = [
  {
    id: 'start',
    title: 'Start everything',
    description:
      'Liga o Ollama + Podman + Open WebUI numa única janela. Abre o navegador em http://localhost:3000.',
    filename: 'BIM_v2_start.bat',
    icon: <Power className="h-4 w-4" />,
    tag: 'core',
    content: `@echo off
setlocal
title BIM v2 - Console
cd /d %~dp0

echo.
echo  ============================================
echo   BIM v2  ::  bringing the JARVIS up ...
echo  ============================================
echo.

:: 1. Start Podman machine
echo [1/4] starting podman machine ...
podman machine start bim-vm || goto :err

:: 2. Start Ollama
echo [2/4] starting ollama server ...
start "ollama" /min cmd /c "ollama serve"

:: 3. Pull models if missing
echo [3/4] ensuring models are present ...
ollama pull llama3.1:70b
ollama pull llama3.1:8b
ollama pull codellama:34b
ollama pull qwen2.5-coder:32b

:: 4. Start Open WebUI in Podman
echo [4/4] starting open-webui ...
podman run -d --rm --name open-webui ^
  --network=host ^
  --device nvidia.com/gpu=all ^
  -v open-webui:/app/backend/data ^
  --restart unless-stopped ^
  ghcr.io/open-webui/open-webui:cuda

timeout /t 4 >nul
start http://localhost:3000
echo.
echo  BIM v2 is online.  Press any key to close this launcher window.
pause >nul
exit /b 0

:err
echo.
echo  Something went wrong. Check the messages above.
pause
exit /b 1
`,
  },
  {
    id: 'stop',
    title: 'Stop everything',
    description:
      'Para o container do Open WebUI e desliga o servidor Ollama em ordem inversa.',
    filename: 'BIM_v2_stop.bat',
    icon: <Power className="h-4 w-4" />,
    tag: 'core',
    content: `@echo off
title BIM v2 - Shutdown
echo.
echo  ============================================
echo   BIM v2  ::  shutting down ...
echo  ============================================
echo.

echo [1/3] stopping open-webui container ...
podman stop open-webui

echo [2/3] stopping ollama ...
taskkill /IM ollama.exe /F >nul 2>&1

echo [3/3] stopping podman machine ...
podman machine stop bim-vm

echo.
echo  BIM v2 is offline. Safe to close.
timeout /t 3 >nul
`,
  },
  {
    id: 'pull-models',
    title: 'Pull all models',
    description:
      'Baixa todos os modelos Ollama que os agentes precisam. Rode uma vez antes do primeiro uso.',
    filename: 'BIM_pull_models.bat',
    icon: <Container className="h-4 w-4" />,
    tag: 'core',
    content: `@echo off
title BIM v2 - Pull models
echo.
echo  Pulling the full model set. This may take a while (30+ GB).
echo.

ollama pull llama3.1:70b
ollama pull llama3.1:8b
ollama pull codellama:34b
ollama pull qwen2.5-coder:32b

echo.
echo  All models ready.
pause
`,
  },
  {
    id: 'agent-python',
    title: 'Run agent · Python Coder',
    description:
      'Atalho pra abrir uma sessão de chat focada no agente Python. Abre direto no Open WebUI com o system prompt carregado.',
    filename: 'BIM_agent_python.bat',
    icon: <FileCode2 className="h-4 w-4" />,
    tag: 'agent',
    content: `@echo off
title BIM v2 - Agent: Python Coder
set AGENT=python
set MODEL=codellama:34b
set URL=http://localhost:3000/#/workspace/bim/%%AGENT%%?model=%%MODEL%%

echo.
echo  ============================================
echo   BIM v2  ::  Python Coder agent
echo  ============================================
echo.

podman machine start bim-vm >nul 2>&1
start "" "%URL%"
echo  Opened Python Coder in your browser.
timeout /t 2 >nul
`,
  },
  {
    id: 'agent-js',
    title: 'Run agent · JS / TS Builder',
    description:
      'Atalho pra abrir uma sessão focada no agente JS/TS com o modelo Qwen 2.5 Coder.',
    filename: 'BIM_agent_js.bat',
    icon: <FileCode2 className="h-4 w-4" />,
    tag: 'agent',
    content: `@echo off
title BIM v2 - Agent: JS / TS Builder
set AGENT=js
set MODEL=qwen2.5-coder:32b
set URL=http://localhost:3000/#/workspace/bim/%%AGENT%%?model=%%MODEL%%

echo.
echo  ============================================
echo   BIM v2  ::  JS / TS Builder agent
echo  ============================================
echo.

podman machine start bim-vm >nul 2>&1
start "" "%URL%"
echo  Opened JS / TS Builder in your browser.
timeout /t 2 >nul
`,
  },
  {
    id: 'agent-excel',
    title: 'Run agent · Excel Analyst',
    description:
      'Sessão focada em planilhas — leitura, fórmulas, pivots. Modelo 70B pra raciocínio financeiro.',
    filename: 'BIM_agent_excel.bat',
    icon: <FileCode2 className="h-4 w-4" />,
    tag: 'agent',
    content: `@echo off
title BIM v2 - Agent: Excel Analyst
set AGENT=excel
set MODEL=llama3.1:70b
set URL=http://localhost:3000/#/workspace/bim/%%AGENT%%?model=%%MODEL%%

podman machine start bim-vm >nul 2>&1
start "" "%URL%"
echo  Opened Excel Analyst in your browser.
timeout /t 2 >nul
`,
  },
  {
    id: 'agent-word',
    title: 'Run agent · Word Writer',
    description:
      'Sessão focada em .docx — relatórios, contratos, templates com preservação de estilos.',
    filename: 'BIM_agent_word.bat',
    icon: <FileCode2 className="h-4 w-4" />,
    tag: 'agent',
    content: `@echo off
title BIM v2 - Agent: Word Writer
set AGENT=word
set MODEL=llama3.1:70b
set URL=http://localhost:3000/#/workspace/bim/%%AGENT%%?model=%%MODEL%%

podman machine start bim-vm >nul 2>&1
start "" "%URL%"
echo  Opened Word Writer in your browser.
timeout /t 2 >nul
`,
  },
  {
    id: 'agent-games',
    title: 'Run agent · Game Forge',
    description:
      'Atalho pro agente de desenvolvimento de jogos — Godot, Unity, Bevy, pygame.',
    filename: 'BIM_agent_games.bat',
    icon: <FileCode2 className="h-4 w-4" />,
    tag: 'agent',
    content: `@echo off
title BIM v2 - Agent: Game Forge
set AGENT=games
set MODEL=qwen2.5-coder:32b
set URL=http://localhost:3000/#/workspace/bim/%%AGENT%%?model=%%MODEL%%

podman machine start bim-vm >nul 2>&1
start "" "%URL%"
echo  Opened Game Forge in your browser.
timeout /t 2 >nul
`,
  },
  {
    id: 'agent-video',
    title: 'Run agent · Video Studio',
    description:
      'Atalho pro agente de vídeo — ComfyUI, Wan2.1, Hunyuan. Requer ComfyUI rodando na porta 8188.',
    filename: 'BIM_agent_video.bat',
    icon: <FileCode2 className="h-4 w-4" />,
    tag: 'media',
    content: `@echo off
title BIM v2 - Agent: Video Studio
set AGENT=video
set MODEL=llama3.1:70b
set URL=http://localhost:3000/#/workspace/bim/%%AGENT%%?model=%%MODEL%%

podman machine start bim-vm >nul 2>&1
start "" "%URL%"
echo  Opened Video Studio in your browser.
echo  Make sure ComfyUI is running on http://localhost:8188
timeout /t 3 >nul
`,
  },
  {
    id: 'agent-photo',
    title: 'Run agent · Photo Lab',
    description:
      'Atalho pro agente de fotos — SDXL, Flux, ControlNet, inpaint, upscale 4×.',
    filename: 'BIM_agent_photo.bat',
    icon: <FileCode2 className="h-4 w-4" />,
    tag: 'media',
    content: `@echo off
title BIM v2 - Agent: Photo Lab
set AGENT=photo
set MODEL=llama3.1:70b
set URL=http://localhost:3000/#/workspace/bim/%%AGENT%%?model=%%MODEL%%

podman machine start bim-vm >nul 2>&1
start "" "%URL%"
echo  Opened Photo Lab in your browser.
timeout /t 2 >nul
`,
  },
]

/** Quick steps shown at the top of the launcher page. */
export interface LauncherStep {
  n: string
  t: string
  d: string
  icon: React.ReactNode
}

export const LAUNCHER_STEPS: LauncherStep[] = [
  {
    n: '01',
    t: 'Instale os pré-requisitos uma vez',
    d: 'Podman Desktop (com CDI), Ollama, drivers NVIDIA atualizados. Documentação no arquivo Guia_Arquitetura.docx.',
    icon: <Server className="h-4 w-4" />,
  },
  {
    n: '02',
    t: 'Baixe "Start everything"',
    d: 'Roda o BIM_v2_start.bat como administrador na primeira vez pra criar a máquina Podman e baixar os modelos.',
    icon: <Rocket className="h-4 w-4" />,
  },
  {
    n: '03',
    t: 'Abra qualquer agente',
    d: 'Cada agente tem um .bat dedicado. Clique, abre direto no Open WebUI com o modelo certo carregado.',
    icon: <Terminal className="h-4 w-4" />,
  },
]

export function downloadScript(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export async function copyScript(content: string) {
  try {
    await navigator.clipboard.writeText(content)
    return true
  } catch {
    return false
  }
}

export function filterScripts(tag: ScriptTag) {
  return SCRIPTS.filter((s) => s.tag === tag)
}
