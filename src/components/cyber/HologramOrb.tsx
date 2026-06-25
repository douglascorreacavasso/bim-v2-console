import * as React from 'react'
import { cn } from '@/lib/utils'

/**
 * HologramOrb — animated concentric rings + core pulse.
 * Pure CSS / SVG, no external libs.
 */
export function HologramOrb({ className }: { className?: string }) {
  return (
    <div className={cn('relative aspect-square w-full max-w-[420px] mx-auto', className)}>
      {/* Glow */}
      <div className="absolute inset-0 rounded-full bg-glow-cyan" />
      <div className="absolute inset-0 rounded-full bg-glow-violet" />

      <svg viewBox="0 0 200 200" className="relative h-full w-full">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(188 86% 70%)" stopOpacity="1" />
            <stop offset="55%" stopColor="hsl(188 86% 53%)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="hsl(188 86% 53%)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ring" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="hsl(188 86% 53%)" />
            <stop offset="100%" stopColor="hsl(262 83% 58%)" />
          </linearGradient>
        </defs>

        {/* Outer rings */}
        {[1, 0.82, 0.62, 0.42].map((scale, i) => (
          <circle
            key={i}
            cx="100"
            cy="100"
            r={80 * scale}
            fill="none"
            stroke="url(#ring)"
            strokeOpacity={0.18 + i * 0.06}
            strokeDasharray={i % 2 === 0 ? '4 6' : '2 8'}
            strokeWidth={1}
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from={`0 100 100`}
              to={`${i % 2 === 0 ? 360 : -360} 100 100`}
              dur={`${22 + i * 6}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}

        {/* Sweep arc */}
        <path
          d="M 100 20 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="url(#ring)"
          strokeWidth={1.6}
          strokeLinecap="round"
          opacity={0.85}
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 100 100"
            to="360 100 100"
            dur="6s"
            repeatCount="indefinite"
          />
        </path>

        {/* Core */}
        <circle cx="100" cy="100" r="28" fill="url(#core)" />

        {/* Core dot */}
        <circle cx="100" cy="100" r="3.4" fill="hsl(188 90% 92%)">
          <animate attributeName="r" values="3.4;5.4;3.4" dur="2.4s" repeatCount="indefinite" />
        </circle>

        {/* Cross hairs */}
        <line x1="100" y1="14" x2="100" y2="32" stroke="hsl(188 86% 53%)" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="100" y1="168" x2="100" y2="186" stroke="hsl(188 86% 53%)" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="14" y1="100" x2="32" y2="100" stroke="hsl(188 86% 53%)" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="168" y1="100" x2="186" y2="100" stroke="hsl(188 86% 53%)" strokeOpacity="0.55" strokeWidth="1" />

        {/* Numeric ticks */}
        <text x="100" y="10" textAnchor="middle" fontSize="6" fill="hsl(188 86% 70%)" fontFamily="monospace" letterSpacing="2">
          N · 00
        </text>
        <text x="195" y="103" textAnchor="end" fontSize="6" fill="hsl(188 86% 70%)" fontFamily="monospace" letterSpacing="2">
          E · 90
        </text>
        <text x="100" y="198" textAnchor="middle" fontSize="6" fill="hsl(188 86% 70%)" fontFamily="monospace" letterSpacing="2">
          S · 180
        </text>
        <text x="5" y="103" textAnchor="start" fontSize="6" fill="hsl(188 86% 70%)" fontFamily="monospace" letterSpacing="2">
          W · 270
        </text>
      </svg>
    </div>
  )
}
