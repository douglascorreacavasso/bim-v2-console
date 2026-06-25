import type { ReactNode } from 'react'
import {
  Code2,
  FileSpreadsheet,
  FileText,
  Gamepad2,
  Image as ImageIcon,
  Video,
  Bot,
  Sparkles,
  Terminal,
  Cpu,
} from 'lucide-react'

export type AgentCategory = 'reasoning' | 'creative' | 'productivity' | 'media'

export interface AgentDef {
  id: string
  name: string
  role: string
  description: string
  longDescription: string
  icon: ReactNode
  status: 'online' | 'idle' | 'training' | 'offline'
  capabilities: string[]
  model: string
  color: 'cyan' | 'violet' | 'green' | 'orange' | 'pink'
  category: AgentCategory
  href: string
  systemPromptPreview: string
  /** Optional sample inputs shown on agent pages */
  samples?: { label: string; prompt: string }[]
}

/** Core reasoning agents — the multi-model LLM backbone. */
export const reasoningAgents: AgentDef[] = [
  {
    id: 'orion',
    name: 'Orion',
    role: 'Master reasoner · 70B',
    description:
      'Long-context planner. Breaks complex jobs into steps and orchestrates the specialist agents below.',
    longDescription:
      'Orion is the brain of the suite. It reasons over the full conversation history, dispatches tasks to the right specialist agent, validates outputs, and keeps a single coherent thread of work across Python, JS, Excel, Word, gaming, video and photo jobs.',
    icon: <Cpu className="h-5 w-5" />,
    status: 'online',
    capabilities: ['planning', 'orchestration', 'review', 'memory'],
    model: 'llama3.1:70b',
    color: 'cyan',
    category: 'reasoning',
    href: '/agents',
    systemPromptPreview:
      'You are Orion, the planning core. Decompose every request into steps, pick the right specialist, validate the result, then summarise.',
    samples: [
      { label: 'Plan a data pipeline', prompt: 'I need to clean a 1M-row CSV, build a dashboard, and email a daily report.' },
      { label: 'Multi-agent workflow', prompt: 'Build a small 2D platformer, generate cover art, and a 30-second trailer.' },
    ],
  },
  {
    id: 'echo',
    name: 'Echo',
    role: 'Fast responder · 8B',
    description:
      'Low-latency chat. Inline edits, quick refactors, short explanations, code completions in milliseconds.',
    longDescription:
      'Echo is the speed-focused small model — perfect for autocompletion, inline edits, quick syntax questions, and chat that does not need 70B-level reasoning. It cooperates with Orion when you want a fast answer first and a thoughtful review second.',
    icon: <Sparkles className="h-5 w-5" />,
    status: 'online',
    capabilities: ['chat', 'autocomplete', 'inline-edit'],
    model: 'llama3.1:8b',
    color: 'violet',
    category: 'reasoning',
    href: '/agents',
    systemPromptPreview:
      'You are Echo. Reply fast, keep answers short, never hallucinate dependencies — when unsure, defer to Orion.',
    samples: [
      { label: 'Inline refactor', prompt: 'Convert this for-loop into a list comprehension and explain trade-offs.' },
    ],
  },
]

/** Specialist agents — pre-configured for specific work. */
export const specialistAgents: AgentDef[] = [
  {
    id: 'python',
    name: 'Python Coder',
    role: 'Scripts · data · ML',
    description:
      'Pre-configured for Python 3.11. Writes scripts, ETL pipelines, FastAPI services, ML experiments, and Jupyter notebooks.',
    longDescription:
      'Specialised in the full Python ecosystem: standard library, requests, pandas, polars, scikit-learn, pytorch, FastAPI, and pytest. Always creates a venv, pins dependencies in requirements.txt, and prefers idiomatic, type-hinted code.',
    icon: <Code2 className="h-5 w-5" />,
    status: 'online',
    capabilities: ['pandas', 'fastapi', 'pytest', 'ml', 'scripts'],
    model: 'codellama:34b',
    color: 'green',
    category: 'productivity',
    href: '/agents/python',
    systemPromptPreview:
      'You are the Python specialist. Always suggest a venv, write type hints, write tests when relevant, and prefer stdlib + pandas before adding new dependencies.',
    samples: [
      { label: 'ETL pipeline', prompt: 'Read /data/sales.csv, group by month, write to /out/monthly.parquet.' },
      { label: 'FastAPI service', prompt: 'Build a tiny API with /predict that takes a JSON payload and returns a JSON response.' },
    ],
  },
  {
    id: 'js',
    name: 'JS / TS Builder',
    role: 'Frontend · Node · scripts',
    description:
      'JavaScript & TypeScript specialist. Builds React components, Node CLIs, browser extensions, and TypeScript backends.',
    longDescription:
      'Covers modern JS/TS: ES2024, Node 20+, Bun, Vite, React 19, Next.js, Express, Fastify, and Playwright. Defaults to strict TypeScript with explicit types and proper tsconfig setup.',
    icon: <Code2 className="h-5 w-5" />,
    status: 'online',
    capabilities: ['react', 'node', 'typescript', 'vite', 'playwright'],
    model: 'qwen2.5-coder:32b',
    color: 'cyan',
    category: 'productivity',
    href: '/agents/js',
    systemPromptPreview:
      'You are the JavaScript specialist. Prefer strict TypeScript, modern ES syntax, and small, testable modules.',
    samples: [
      { label: 'React component', prompt: 'Build a typed autocomplete component with keyboard navigation.' },
      { label: 'Node CLI', prompt: 'CLI that watches a folder and posts file events to a webhook.' },
    ],
  },
  {
    id: 'excel',
    name: 'Excel Analyst',
    role: 'Spreadsheets · formulas · VBA',
    description:
      'Reads, audits, and rewrites Excel files. Builds formulas, pivot tables, charts, and clean VBA macros.',
    longDescription:
      'Works with .xlsx and .xlsm. Generates openpyxl scripts to read / audit / rewrite sheets, builds dynamic formulas, and produces VBA only when explicitly asked. Always preserves formatting and creates a backup before destructive edits.',
    icon: <FileSpreadsheet className="h-5 w-5" />,
    status: 'online',
    capabilities: ['openpyxl', 'formulas', 'pivot', 'charts', 'vba'],
    model: 'llama3.1:70b',
    color: 'green',
    category: 'productivity',
    href: '/agents/excel',
    systemPromptPreview:
      'You are the Excel specialist. Prefer openpyxl scripts over VBA unless asked. Always validate formulas with sample data before delivering.',
    samples: [
      { label: 'Pivot summary', prompt: 'Open /data/sales.xlsx, build a pivot by region and month, save to /out/summary.xlsx.' },
      { label: 'Clean messy sheet', prompt: 'Trim whitespace, normalise dates to ISO, and remove duplicate rows.' },
    ],
  },
  {
    id: 'word',
    name: 'Word Writer',
    role: 'Docs · reports · templates',
    description:
      'Builds, edits and reviews .docx documents: reports, contracts, technical docs, and templates.',
    longDescription:
      'Uses python-docx to read and rewrite documents while preserving styles, headings, and tables. Generates consistent headings, table of contents, and clean section breaks. Can also summarise long PDFs and convert them into structured Word docs.',
    icon: <FileText className="h-5 w-5" />,
    status: 'online',
    capabilities: ['python-docx', 'templates', 'toc', 'styles'],
    model: 'llama3.1:70b',
    color: 'orange',
    category: 'productivity',
    href: '/agents/word',
    systemPromptPreview:
      'You are the Word specialist. Preserve existing styles, use semantic headings, never replace text inside tables without confirmation.',
    samples: [
      { label: 'Quarterly report', prompt: 'Draft a 5-page quarterly report with executive summary and 3 sections.' },
      { label: 'Contract template', prompt: 'Generate a freelance services contract template with placeholders.' },
    ],
  },
  {
    id: 'games',
    name: 'Game Forge',
    role: '2D · 3D · mechanics',
    description:
      'Pre-configured for game dev: Godot / Unity / Bevy. Writes mechanics, level scripts, shaders and AI behaviours.',
    longDescription:
      'Knows Godot 4 (GDScript + C#), Unity 2023 (C#), Bevy (Rust), and pygame for prototypes. Designs clean game loops, balanced enemy AI, and reusable component systems. Generates seedable level layouts and game-ready sprite / tile specs.',
    icon: <Gamepad2 className="h-5 w-5" />,
    status: 'training',
    capabilities: ['godot', 'unity', 'bevy', 'shaders', 'ai'],
    model: 'qwen2.5-coder:32b',
    color: 'pink',
    category: 'creative',
    href: '/agents/games',
    systemPromptPreview:
      'You are the Game Forge. Pick the smallest engine that fits the request. Prefer data-driven design and reusable components.',
    samples: [
      { label: '2D platformer', prompt: 'Sketch a 2D platformer core loop with double-jump, dash, and enemy patrol.' },
      { label: 'Procedural level', prompt: 'Build a seedable dungeon generator with rooms + corridors in Bevy.' },
    ],
  },
  {
    id: 'video',
    name: 'Video Studio',
    role: 'ComfyUI · pipelines',
    description:
      'Drives ComfyUI for video generation. Wan2.1, Hunyuan, LTX-Video, AnimateDiff — animated portraits, ad clips, and edits.',
    longDescription:
      'Hands-on knowledge of ComfyUI workflows: text-to-video, image-to-video, video-to-video, keyframe interpolation, and LoRA stacks. Translates natural language prompts into reproducible JSON workflow files you can drop straight into ComfyUI.',
    icon: <Video className="h-5 w-5" />,
    status: 'online',
    capabilities: ['comfyui', 'wan2.1', 'hunyuan', 'ltx', 'lora'],
    model: 'llama3.1:70b',
    color: 'violet',
    category: 'media',
    href: '/agents/video',
    systemPromptPreview:
      'You are the Video Studio. Translate ideas into reproducible ComfyUI workflows — never invent nodes, prefer existing community templates.',
    samples: [
      { label: 'Product ad', prompt: 'Generate a 6-second ad clip of a perfume bottle on rotating stage with neon reflections.' },
    ],
  },
  {
    id: 'photo',
    name: 'Photo Lab',
    role: 'SD · upscale · edit',
    description:
      'Stable Diffusion pipelines: txt2img, img2img, inpaint, ControlNet, upscalers and LoRA stacks.',
    longDescription:
      'Drives ComfyUI / A1111 / Forge pipelines for image generation, inpainting, background removal, face restoration, and 4× upscaling. Generates reproducible JSON workflow files and picks the right sampler, scheduler, and CFG for each task.',
    icon: <ImageIcon className="h-5 w-5" />,
    status: 'online',
    capabilities: ['sdxl', 'flux', 'controlnet', 'inpaint', 'upscale'],
    model: 'llama3.1:70b',
    color: 'pink',
    category: 'media',
    href: '/agents/photo',
    systemPromptPreview:
      'You are the Photo Lab. Always emit a reproducible ComfyUI JSON workflow. Prefer SDXL or Flux unless the user asks otherwise.',
    samples: [
      { label: 'Inpaint object', prompt: 'Remove the person on the left and inpaint with neutral background.' },
      { label: '4× upscale', prompt: 'Upscale /in/photo.png to 4× with face restoration enabled.' },
    ],
  },
]

export const allAgents: AgentDef[] = [...reasoningAgents, ...specialistAgents]

export function getAgentById(id: string): AgentDef | undefined {
  return allAgents.find((a) => a.id === id)
}
