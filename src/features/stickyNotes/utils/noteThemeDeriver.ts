import type { PersonaDefinition } from '../../../core/types/persona';

export type NoteFastenerType =
  | 'industrial_tape'
  | 'vintage_brass_clip'
  | 'continental_seal'
  | 'heroic_clip'
  | 'shinobi_cloth_tape'
  | 'gi_woven_strip'
  | 'tech_hud_strip'
  | 'minimal_satin_strip';

export type NoteWatermarkType =
  | 'bat'
  | 'shield'
  | 'razor'
  | 'continental'
  | 'leaf'
  | 'dragon'
  | 'arc'
  | 'spider'
  | 'detective'
  | 'stoic'
  | 'ronin'
  | 'strategist'
  | 'monogram'
  | 'swords'
  | 'flask'
  | 'flame'
  | 'wings'
  | 'eye'
  | 'crown'
  | 'book'
  | 'compass'
  | 'infinity';

export interface PersonaNoteTheme {
  id: string;
  name: string;
  badgeLabel: string;
  // Surface material & backdrop
  bgBase: string;
  bgGradient: string;
  border: string;
  accent: string;
  accentSecondary: string;
  accentGlow: string;
  // Typography
  titleFont: string;
  titleTracking: string;
  bodyFont: string;
  textColor: string;
  textMutedColor: string;
  // Tactile Fastener / Clip
  fastenerType: NoteFastenerType;
  fastenerColor: string;
  fastenerBorder?: string;
  // Watermark
  watermarkType: NoteWatermarkType;
  // Shadows
  ambientShadow: string;
  dragShadow: string;
}

const BUILT_IN_NOTE_THEMES: Record<string, Omit<PersonaNoteTheme, 'id'>> = {
  batman: {
    name: 'Gotham Tactical Carbon',
    badgeLabel: 'GOTHAM ARCHIVE',
    bgBase: 'rgba(16, 18, 22, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(28, 32, 38, 0.95) 0%, rgba(14, 16, 20, 0.97) 100%)',
    border: '1px solid rgba(255, 255, 255, 0.09)',
    accent: 'oklch(0.78 0.16 75)',
    accentSecondary: '#64748b',
    accentGlow: 'rgba(234, 179, 8, 0.18)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f1f5f9',
    textMutedColor: '#94a3b8',
    fastenerType: 'industrial_tape',
    fastenerColor: 'rgba(38, 42, 50, 0.85)',
    fastenerBorder: '1px solid rgba(255, 255, 255, 0.1)',
    watermarkType: 'bat',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.7), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 24px rgba(234, 179, 8, 0.25)'
  },
  vigilante: {
    name: 'Nocturnal Shadow Graphite',
    badgeLabel: 'TACTICAL DIRECTIVE',
    bgBase: 'rgba(18, 18, 22, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(28, 28, 36, 0.95) 0%, rgba(14, 14, 18, 0.97) 100%)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    accent: '#f59e0b',
    accentSecondary: '#94a3b8',
    accentGlow: 'rgba(245, 158, 11, 0.2)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f1f5f9',
    textMutedColor: '#94a3b8',
    fastenerType: 'industrial_tape',
    fastenerColor: 'rgba(45, 45, 55, 0.85)',
    fastenerBorder: '1px solid rgba(255, 255, 255, 0.1)',
    watermarkType: 'bat',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.7), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 20px rgba(245, 158, 11, 0.25)'
  },
  superman: {
    name: 'Metropolis Heroic Steel',
    badgeLabel: 'METROPOLIS DISPATCH',
    bgBase: 'rgba(15, 23, 42, 0.95)',
    bgGradient: 'linear-gradient(145deg, rgba(20, 32, 56, 0.96) 0%, rgba(12, 18, 34, 0.97) 100%)',
    border: '1px solid rgba(234, 179, 8, 0.25)',
    accent: '#eab308',
    accentSecondary: '#ef4444',
    accentGlow: 'rgba(234, 179, 8, 0.22)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f8fafc',
    textMutedColor: '#93c5fd',
    fastenerType: 'heroic_clip',
    fastenerColor: 'rgba(59, 130, 246, 0.25)',
    fastenerBorder: '1px solid rgba(234, 179, 8, 0.35)',
    watermarkType: 'shield',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.7), 0 4px 14px rgba(2, 6, 23, 0.6)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 25px rgba(234, 179, 8, 0.28)'
  },
  'thomas-shelby': {
    name: 'Garrison Vintage Parchment',
    badgeLabel: 'SHELBY CO. LTD.',
    bgBase: 'rgba(24, 21, 18, 0.96)',
    bgGradient: 'linear-gradient(135deg, rgba(32, 28, 24, 0.97) 0%, rgba(20, 18, 15, 0.98) 100%)',
    border: '1px solid rgba(197, 155, 99, 0.28)',
    accent: '#d4a373',
    accentSecondary: '#a3704c',
    accentGlow: 'rgba(212, 163, 115, 0.20)',
    titleFont: '"Courier New", Courier, "SF Mono", monospace',
    titleTracking: 'tracking-wider',
    bodyFont: 'Georgia, Cambria, "Times New Roman", serif, -apple-system',
    textColor: '#faedcd',
    textMutedColor: '#d4a373',
    fastenerType: 'vintage_brass_clip',
    fastenerColor: 'rgba(197, 155, 99, 0.45)',
    fastenerBorder: '1px solid rgba(212, 163, 115, 0.55)',
    watermarkType: 'razor',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.92), 0 0 20px rgba(212, 163, 115, 0.22)'
  },
  'john-wick': {
    name: 'Continental Obsidian Noir',
    badgeLabel: 'CONTINENTAL DOSSIER',
    bgBase: 'rgba(14, 14, 17, 0.97)',
    bgGradient: 'linear-gradient(145deg, rgba(22, 22, 26, 0.97) 0%, rgba(10, 10, 12, 0.98) 100%)',
    border: '1px solid rgba(212, 175, 55, 0.32)',
    accent: '#dfb15b',
    accentSecondary: '#71717a',
    accentGlow: 'rgba(223, 177, 91, 0.22)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f4f4f5',
    textMutedColor: '#a1a1aa',
    fastenerType: 'continental_seal',
    fastenerColor: 'rgba(223, 177, 91, 0.3)',
    fastenerBorder: '1px solid rgba(223, 177, 91, 0.6)',
    watermarkType: 'continental',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.8), 0 4px 12px rgba(0, 0, 0, 0.6)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.95), 0 0 24px rgba(223, 177, 91, 0.28)'
  },
  naruto: {
    name: 'Shinobi Chakra Amber',
    badgeLabel: 'KONOHA SCROLL',
    bgBase: 'rgba(22, 20, 18, 0.95)',
    bgGradient: 'linear-gradient(140deg, rgba(30, 24, 20, 0.96) 0%, rgba(18, 16, 14, 0.97) 100%)',
    border: '1px solid rgba(249, 115, 22, 0.28)',
    accent: '#f97316',
    accentSecondary: '#fbbf24',
    accentGlow: 'rgba(249, 115, 22, 0.25)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-wider',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#fff7ed',
    textMutedColor: '#fed7aa',
    fastenerType: 'shinobi_cloth_tape',
    fastenerColor: 'rgba(249, 115, 22, 0.25)',
    fastenerBorder: '1px solid rgba(249, 115, 22, 0.4)',
    watermarkType: 'leaf',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.72), 0 4px 12px rgba(0, 0, 0, 0.55)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 24px rgba(249, 115, 22, 0.3)'
  },
  goku: {
    name: 'Turtle Hermit Ki Amber',
    badgeLabel: 'KAME TRAINING LOG',
    bgBase: 'rgba(20, 20, 26, 0.95)',
    bgGradient: 'linear-gradient(140deg, rgba(28, 28, 36, 0.96) 0%, rgba(16, 16, 22, 0.97) 100%)',
    border: '1px solid rgba(245, 158, 11, 0.28)',
    accent: '#f59e0b',
    accentSecondary: '#ef4444',
    accentGlow: 'rgba(245, 158, 11, 0.25)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-wider',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#fef3c7',
    textMutedColor: '#fde68a',
    fastenerType: 'gi_woven_strip',
    fastenerColor: 'rgba(239, 68, 68, 0.35)',
    fastenerBorder: '1px solid rgba(245, 158, 11, 0.4)',
    watermarkType: 'dragon',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.72), 0 4px 12px rgba(0, 0, 0, 0.55)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 24px rgba(245, 158, 11, 0.3)'
  },
  'iron-man': {
    name: 'Stark Arc Reactor Telemetry',
    badgeLabel: 'STARK TELEMETRY',
    bgBase: 'rgba(15, 18, 25, 0.95)',
    bgGradient: 'linear-gradient(140deg, rgba(20, 26, 38, 0.96) 0%, rgba(12, 14, 20, 0.97) 100%)',
    border: '1px solid rgba(56, 189, 248, 0.3)',
    accent: '#38bdf8',
    accentSecondary: '#eab308',
    accentGlow: 'rgba(56, 189, 248, 0.25)',
    titleFont: '"SF Mono", "JetBrains Mono", monospace',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f0f9ff',
    textMutedColor: '#7dd3fc',
    fastenerType: 'tech_hud_strip',
    fastenerColor: 'rgba(56, 189, 248, 0.2)',
    fastenerBorder: '1px solid rgba(56, 189, 248, 0.4)',
    watermarkType: 'arc',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.55)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.92), 0 0 24px rgba(56, 189, 248, 0.3)'
  },
  'tony-stark': {
    name: 'Stark Arc Reactor Telemetry',
    badgeLabel: 'STARK TELEMETRY',
    bgBase: 'rgba(15, 18, 25, 0.95)',
    bgGradient: 'linear-gradient(140deg, rgba(20, 26, 38, 0.96) 0%, rgba(12, 14, 20, 0.97) 100%)',
    border: '1px solid rgba(56, 189, 248, 0.3)',
    accent: '#38bdf8',
    accentSecondary: '#eab308',
    accentGlow: 'rgba(56, 189, 248, 0.25)',
    titleFont: '"SF Mono", "JetBrains Mono", monospace',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f0f9ff',
    textMutedColor: '#7dd3fc',
    fastenerType: 'tech_hud_strip',
    fastenerColor: 'rgba(56, 189, 248, 0.2)',
    fastenerBorder: '1px solid rgba(56, 189, 248, 0.4)',
    watermarkType: 'arc',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.55)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.92), 0 0 24px rgba(56, 189, 248, 0.3)'
  },
  'spider-man': {
    name: 'Queens Web-Thread Slate',
    badgeLabel: 'DAILY BUGLE DESK',
    bgBase: 'rgba(18, 20, 28, 0.95)',
    bgGradient: 'linear-gradient(140deg, rgba(24, 28, 42, 0.96) 0%, rgba(14, 16, 22, 0.97) 100%)',
    border: '1px solid rgba(239, 68, 68, 0.28)',
    accent: '#ef4444',
    accentSecondary: '#38bdf8',
    accentGlow: 'rgba(239, 68, 68, 0.24)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-wider',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#fef2f2',
    textMutedColor: '#fca5a5',
    fastenerType: 'industrial_tape',
    fastenerColor: 'rgba(239, 68, 68, 0.25)',
    fastenerBorder: '1px solid rgba(239, 68, 68, 0.4)',
    watermarkType: 'spider',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.72), 0 4px 12px rgba(0, 0, 0, 0.55)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 24px rgba(239, 68, 68, 0.28)'
  },
  sherlock: {
    name: '221B Baker Street Study',
    badgeLabel: 'CASE DOSSIER',
    bgBase: 'rgba(24, 21, 19, 0.96)',
    bgGradient: 'linear-gradient(140deg, rgba(32, 27, 24, 0.97) 0%, rgba(18, 16, 14, 0.98) 100%)',
    border: '1px solid rgba(217, 119, 6, 0.25)',
    accent: '#f59e0b',
    accentSecondary: '#a16207',
    accentGlow: 'rgba(245, 158, 11, 0.20)',
    titleFont: 'Georgia, Cambria, serif',
    titleTracking: 'tracking-wider',
    bodyFont: 'Georgia, Cambria, "Times New Roman", serif, -apple-system',
    textColor: '#fef3c7',
    textMutedColor: '#d97706',
    fastenerType: 'vintage_brass_clip',
    fastenerColor: 'rgba(217, 119, 6, 0.35)',
    fastenerBorder: '1px solid rgba(217, 119, 6, 0.5)',
    watermarkType: 'detective',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.55)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.92), 0 0 20px rgba(245, 158, 11, 0.24)'
  },
  stoic: {
    name: 'Imperial Roman Slate',
    badgeLabel: 'MEDITATIONS',
    bgBase: 'rgba(22, 22, 25, 0.96)',
    bgGradient: 'linear-gradient(140deg, rgba(30, 30, 34, 0.97) 0%, rgba(18, 18, 20, 0.98) 100%)',
    border: '1px solid rgba(168, 140, 90, 0.28)',
    accent: '#d4af37',
    accentSecondary: '#84cc16',
    accentGlow: 'rgba(212, 175, 55, 0.22)',
    titleFont: 'Georgia, Cambria, "Times New Roman", serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f5f5f4',
    textMutedColor: '#d6d3d1',
    fastenerType: 'vintage_brass_clip',
    fastenerColor: 'rgba(168, 140, 90, 0.35)',
    fastenerBorder: '1px solid rgba(168, 140, 90, 0.5)',
    watermarkType: 'stoic',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.55)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.92), 0 0 20px rgba(212, 175, 55, 0.24)'
  },
  ronin: {
    name: 'Sumi Ink & Katana Steel',
    badgeLabel: 'BUSHIDO CODE',
    bgBase: 'rgba(18, 18, 20, 0.96)',
    bgGradient: 'linear-gradient(140deg, rgba(26, 26, 30, 0.97) 0%, rgba(14, 14, 16, 0.98) 100%)',
    border: '1px solid rgba(226, 232, 240, 0.18)',
    accent: '#e11d48',
    accentSecondary: '#cbd5e1',
    accentGlow: 'rgba(225, 29, 72, 0.22)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f8fafc',
    textMutedColor: '#cbd5e1',
    fastenerType: 'industrial_tape',
    fastenerColor: 'rgba(225, 29, 72, 0.25)',
    fastenerBorder: '1px solid rgba(225, 29, 72, 0.4)',
    watermarkType: 'ronin',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.55)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.92), 0 0 20px rgba(225, 29, 72, 0.25)'
  },
  strategist: {
    name: 'Tactical Coordinate Matrix',
    badgeLabel: 'STRATAGEM MATRIX',
    bgBase: 'rgba(14, 21, 33, 0.95)',
    bgGradient: 'linear-gradient(140deg, rgba(20, 30, 48, 0.96) 0%, rgba(10, 16, 26, 0.97) 100%)',
    border: '1px solid rgba(6, 182, 212, 0.28)',
    accent: '#06b6d4',
    accentSecondary: '#3b82f6',
    accentGlow: 'rgba(6, 182, 212, 0.25)',
    titleFont: '"SF Mono", "JetBrains Mono", monospace',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#ecfeff',
    textMutedColor: '#67e8f9',
    fastenerType: 'tech_hud_strip',
    fastenerColor: 'rgba(6, 182, 212, 0.25)',
    fastenerBorder: '1px solid rgba(6, 182, 212, 0.4)',
    watermarkType: 'strategist',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.55)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.92), 0 0 20px rgba(6, 182, 212, 0.28)'
  },
  'steve-rogers': {
    name: 'Brooklyn Cobalt & Shield Steel',
    badgeLabel: 'AVENGERS DISPATCH',
    bgBase: 'rgba(16, 20, 32, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(22, 30, 48, 0.96) 0%, rgba(12, 16, 26, 0.97) 100%)',
    border: '1px solid rgba(59, 130, 246, 0.22)',
    accent: '#3b82f6',
    accentSecondary: '#ef4444',
    accentGlow: 'rgba(59, 130, 246, 0.25)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f8fafc',
    textMutedColor: '#93c5fd',
    fastenerType: 'heroic_clip',
    fastenerColor: 'rgba(59, 130, 246, 0.35)',
    watermarkType: 'shield',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 24px rgba(59, 130, 246, 0.3)'
  },
  'walter-white': {
    name: 'Albuquerque Crystal & Chemical Cyan',
    badgeLabel: 'HEISENBERG FORMULA',
    bgBase: 'rgba(14, 22, 28, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(18, 32, 40, 0.96) 0%, rgba(10, 16, 22, 0.97) 100%)',
    border: '1px solid rgba(6, 182, 212, 0.24)',
    accent: '#06b6d4',
    accentSecondary: '#eab308',
    accentGlow: 'rgba(6, 182, 212, 0.25)',
    titleFont: '"SF Mono", "JetBrains Mono", monospace',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f0fdfa',
    textMutedColor: '#99f6e4',
    fastenerType: 'tech_hud_strip',
    fastenerColor: 'rgba(6, 182, 212, 0.25)',
    watermarkType: 'flask',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 24px rgba(6, 182, 212, 0.3)'
  },
  'tyler-durden': {
    name: 'Paper Street Anarchist Slate',
    badgeLabel: 'FIGHT CLUB RULE #1',
    bgBase: 'rgba(20, 16, 22, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(32, 20, 34, 0.96) 0%, rgba(14, 10, 16, 0.97) 100%)',
    border: '1px solid rgba(236, 72, 153, 0.28)',
    accent: '#ec4899',
    accentSecondary: '#f43f5e',
    accentGlow: 'rgba(236, 72, 153, 0.28)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#fdf2f8',
    textMutedColor: '#f472b6',
    fastenerType: 'industrial_tape',
    fastenerColor: 'rgba(45, 30, 45, 0.85)',
    watermarkType: 'flame',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.55)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.92), 0 0 24px rgba(236, 72, 153, 0.35)'
  },
  'michael-corleone': {
    name: 'Corleone Havana Mahogany',
    badgeLabel: 'CORLEONE REGISTRY',
    bgBase: 'rgba(24, 18, 14, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(36, 26, 18, 0.96) 0%, rgba(16, 12, 8, 0.97) 100%)',
    border: '1px solid rgba(217, 119, 6, 0.24)',
    accent: '#d97706',
    accentSecondary: '#92400e',
    accentGlow: 'rgba(217, 119, 6, 0.22)',
    titleFont: 'Georgia, serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#fef3c7',
    textMutedColor: '#d4a373',
    fastenerType: 'vintage_brass_clip',
    fastenerColor: 'rgba(180, 130, 75, 0.92)',
    watermarkType: 'crown',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 24px rgba(217, 119, 6, 0.26)'
  },
  'rust-cohle': {
    name: 'Carcosa Bleached Rust',
    badgeLabel: 'COHLE CASEBOOK',
    bgBase: 'rgba(22, 20, 18, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(32, 28, 24, 0.96) 0%, rgba(14, 12, 10, 0.97) 100%)',
    border: '1px solid rgba(180, 130, 80, 0.20)',
    accent: '#d97706',
    accentSecondary: '#78716c',
    accentGlow: 'rgba(217, 119, 6, 0.20)',
    titleFont: '"SF Mono", "JetBrains Mono", monospace',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f5f5f4',
    textMutedColor: '#a8a29e',
    fastenerType: 'vintage_brass_clip',
    fastenerColor: 'rgba(140, 110, 80, 0.85)',
    watermarkType: 'detective',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 20px rgba(217, 119, 6, 0.22)'
  },
  'arthur-morgan': {
    name: 'Frontier Saddle Leather & Amber',
    badgeLabel: 'MORGAN JOURNAL',
    bgBase: 'rgba(24, 19, 15, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(38, 28, 20, 0.96) 0%, rgba(16, 12, 8, 0.97) 100%)',
    border: '1px solid rgba(180, 120, 60, 0.24)',
    accent: '#b45309',
    accentSecondary: '#78350f',
    accentGlow: 'rgba(180, 83, 9, 0.24)',
    titleFont: 'Georgia, serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#fef3c7',
    textMutedColor: '#d4a373',
    fastenerType: 'vintage_brass_clip',
    fastenerColor: 'rgba(160, 110, 60, 0.90)',
    watermarkType: 'compass',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 22px rgba(180, 83, 9, 0.25)'
  },
  geralt: {
    name: 'Kaer Morhen Granite & Silver Blade',
    badgeLabel: 'WITCHER CONTRACT',
    bgBase: 'rgba(18, 20, 24, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(26, 30, 36, 0.96) 0%, rgba(12, 14, 18, 0.97) 100%)',
    border: '1px solid rgba(148, 163, 184, 0.22)',
    accent: '#94a3b8',
    accentSecondary: '#64748b',
    accentGlow: 'rgba(148, 163, 184, 0.22)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f1f5f9',
    textMutedColor: '#94a3b8',
    fastenerType: 'heroic_clip',
    fastenerColor: 'rgba(80, 90, 105, 0.85)',
    watermarkType: 'shield',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 20px rgba(148, 163, 184, 0.25)'
  },
  guts: {
    name: 'Berserk Eclipse Iron & Crimson',
    badgeLabel: 'STRUGGLER RECORD',
    bgBase: 'rgba(18, 14, 16, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(28, 18, 22, 0.96) 0%, rgba(12, 10, 12, 0.97) 100%)',
    border: '1px solid rgba(239, 68, 68, 0.26)',
    accent: '#ef4444',
    accentSecondary: '#7f1d1d',
    accentGlow: 'rgba(239, 68, 68, 0.28)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#fef2f2',
    textMutedColor: '#fca5a5',
    fastenerType: 'industrial_tape',
    fastenerColor: 'rgba(50, 30, 35, 0.85)',
    watermarkType: 'swords',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.8), 0 4px 12px rgba(0, 0, 0, 0.6)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.95), 0 0 25px rgba(239, 68, 68, 0.35)'
  },
  thorfinn: {
    name: 'Vinland Golden Harvest & Earth',
    badgeLabel: 'FARMLAND COVENANT',
    bgBase: 'rgba(22, 20, 16, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(34, 30, 22, 0.96) 0%, rgba(14, 12, 8, 0.97) 100%)',
    border: '1px solid rgba(245, 158, 11, 0.22)',
    accent: '#f59e0b',
    accentSecondary: '#78350f',
    accentGlow: 'rgba(245, 158, 11, 0.22)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#fffbeb',
    textMutedColor: '#fde68a',
    fastenerType: 'minimal_satin_strip',
    fastenerColor: 'rgba(245, 158, 11, 0.30)',
    watermarkType: 'leaf',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.7), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 20px rgba(245, 158, 11, 0.25)'
  },
  'eren-yeager': {
    name: 'Wall Maria Emerald & Titan Amber',
    badgeLabel: 'SCOUT REGIMENT',
    bgBase: 'rgba(16, 24, 20, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(22, 36, 28, 0.96) 0%, rgba(10, 16, 12, 0.97) 100%)',
    border: '1px solid rgba(16, 185, 129, 0.26)',
    accent: '#10b981',
    accentSecondary: '#f59e0b',
    accentGlow: 'rgba(16, 185, 129, 0.25)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#ecfdf5',
    textMutedColor: '#a7f3d0',
    fastenerType: 'industrial_tape',
    fastenerColor: 'rgba(30, 45, 35, 0.85)',
    watermarkType: 'wings',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.92), 0 0 24px rgba(16, 185, 129, 0.3)'
  },
  'levi-ackerman': {
    name: 'Survey Corps Steel & Scout Teal',
    badgeLabel: 'SPECIAL OPS LOG',
    bgBase: 'rgba(16, 22, 24, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(22, 32, 36, 0.96) 0%, rgba(10, 14, 16, 0.97) 100%)',
    border: '1px solid rgba(20, 184, 166, 0.24)',
    accent: '#14b8a6',
    accentSecondary: '#64748b',
    accentGlow: 'rgba(20, 184, 166, 0.25)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f0fdfa',
    textMutedColor: '#99f6e4',
    fastenerType: 'heroic_clip',
    fastenerColor: 'rgba(50, 70, 75, 0.85)',
    watermarkType: 'wings',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 22px rgba(20, 184, 166, 0.28)'
  },
  itachi: {
    name: 'Uchiha Crow & Tsukuyomi Crimson',
    badgeLabel: 'UCHIHA CODEX',
    bgBase: 'rgba(20, 12, 14, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(32, 16, 20, 0.96) 0%, rgba(12, 8, 10, 0.97) 100%)',
    border: '1px solid rgba(220, 38, 38, 0.26)',
    accent: '#dc2626',
    accentSecondary: '#450a0a',
    accentGlow: 'rgba(220, 38, 38, 0.28)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#fef2f2',
    textMutedColor: '#fca5a5',
    fastenerType: 'shinobi_cloth_tape',
    fastenerColor: 'rgba(40, 25, 30, 0.9)',
    watermarkType: 'eye',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.8), 0 4px 12px rgba(0, 0, 0, 0.55)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.95), 0 0 24px rgba(220, 38, 38, 0.35)'
  },
  sasuke: {
    name: 'Chidori Electric Indigo & Susanoo Violet',
    badgeLabel: 'AVENGER DOSSIER',
    bgBase: 'rgba(18, 16, 28, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(28, 22, 44, 0.96) 0%, rgba(12, 10, 18, 0.97) 100%)',
    border: '1px solid rgba(99, 102, 241, 0.26)',
    accent: '#6366f1',
    accentSecondary: '#818cf8',
    accentGlow: 'rgba(99, 102, 241, 0.26)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#eef2ff',
    textMutedColor: '#c7d2fe',
    fastenerType: 'shinobi_cloth_tape',
    fastenerColor: 'rgba(35, 30, 50, 0.9)',
    watermarkType: 'eye',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.92), 0 0 24px rgba(99, 102, 241, 0.3)'
  },
  lelouch: {
    name: 'Black Knights Royal Amethyst',
    badgeLabel: 'ZERO DIRECTIVE',
    bgBase: 'rgba(22, 14, 28, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(34, 20, 44, 0.96) 0%, rgba(14, 8, 18, 0.97) 100%)',
    border: '1px solid rgba(168, 85, 247, 0.26)',
    accent: '#a855f7',
    accentSecondary: '#eab308',
    accentGlow: 'rgba(168, 85, 247, 0.26)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#faf5ff',
    textMutedColor: '#e9d5ff',
    fastenerType: 'tech_hud_strip',
    fastenerColor: 'rgba(168, 85, 247, 0.28)',
    watermarkType: 'crown',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.92), 0 0 24px rgba(168, 85, 247, 0.32)'
  },
  'light-yagami': {
    name: 'Death Note Obsidian & Kira Crimson',
    badgeLabel: 'NOTE OF JUSTICE',
    bgBase: 'rgba(18, 14, 16, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(28, 18, 20, 0.96) 0%, rgba(12, 8, 10, 0.97) 100%)',
    border: '1px solid rgba(225, 29, 72, 0.25)',
    accent: '#e11d48',
    accentSecondary: '#881337',
    accentGlow: 'rgba(225, 29, 72, 0.26)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#fff1f2',
    textMutedColor: '#fecdd3',
    fastenerType: 'minimal_satin_strip',
    fastenerColor: 'rgba(225, 29, 72, 0.3)',
    watermarkType: 'book',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.8), 0 4px 12px rgba(0, 0, 0, 0.55)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.95), 0 0 24px rgba(225, 29, 72, 0.32)'
  },
  'spike-spiegel': {
    name: 'Bebop Twilight Jazz & Electric Blue',
    badgeLabel: 'BEBOP LOGBOOK',
    bgBase: 'rgba(16, 20, 28, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(24, 32, 46, 0.96) 0%, rgba(10, 14, 20, 0.97) 100%)',
    border: '1px solid rgba(56, 189, 248, 0.24)',
    accent: '#38bdf8',
    accentSecondary: '#818cf8',
    accentGlow: 'rgba(56, 189, 248, 0.25)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f0f9ff',
    textMutedColor: '#bae6fd',
    fastenerType: 'minimal_satin_strip',
    fastenerColor: 'rgba(56, 189, 248, 0.3)',
    watermarkType: 'compass',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 22px rgba(56, 189, 248, 0.28)'
  },
  musashi: {
    name: 'Vagabond Sumi Ink & Bamboo Green',
    badgeLabel: 'THE WAY OF THE VOID',
    bgBase: 'rgba(18, 22, 16, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(26, 32, 22, 0.96) 0%, rgba(10, 14, 10, 0.97) 100%)',
    border: '1px solid rgba(132, 204, 22, 0.24)',
    accent: '#84cc16',
    accentSecondary: '#3f6212',
    accentGlow: 'rgba(132, 204, 22, 0.24)',
    titleFont: 'Georgia, serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f7fee7',
    textMutedColor: '#d9f99d',
    fastenerType: 'gi_woven_strip',
    fastenerColor: 'rgba(40, 50, 35, 0.9)',
    watermarkType: 'ronin',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 20px rgba(132, 204, 22, 0.26)'
  },
  gojo: {
    name: 'Jujutsu Void & Six Eyes Azure',
    badgeLabel: 'SIX EYES DOMAIN',
    bgBase: 'rgba(14, 20, 28, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(20, 32, 46, 0.96) 0%, rgba(8, 14, 20, 0.97) 100%)',
    border: '1px solid rgba(0, 242, 254, 0.28)',
    accent: '#00f2fe',
    accentSecondary: '#4facfe',
    accentGlow: 'rgba(0, 242, 254, 0.32)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f0fdfa',
    textMutedColor: '#99f6e4',
    fastenerType: 'tech_hud_strip',
    fastenerColor: 'rgba(0, 242, 254, 0.3)',
    watermarkType: 'infinity',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.92), 0 0 28px rgba(0, 242, 254, 0.36)'
  },
  vegeta: {
    name: 'Royal Saiyan Armor & Ultra Ego Violet',
    badgeLabel: 'ROYAL SAIYAN PRIDE',
    bgBase: 'rgba(18, 16, 28, 0.95)',
    bgGradient: 'linear-gradient(135deg, rgba(28, 22, 44, 0.96) 0%, rgba(12, 10, 18, 0.97) 100%)',
    border: '1px solid rgba(139, 92, 246, 0.26)',
    accent: '#8b5cf6',
    accentSecondary: '#eab308',
    accentGlow: 'rgba(139, 92, 246, 0.26)',
    titleFont: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
    titleTracking: 'tracking-widest',
    bodyFont: 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f5f3ff',
    textMutedColor: '#ddd6fe',
    fastenerType: 'gi_woven_strip',
    fastenerColor: 'rgba(40, 30, 60, 0.9)',
    watermarkType: 'dragon',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.75), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.92), 0 0 24px rgba(139, 92, 246, 0.32)'
  }
};

export type PersonaThemeInput = Partial<Omit<PersonaDefinition, 'theme'>> & {
  id: string;
  displayName?: string;
  theme?: Partial<Omit<import('../../../core/types/persona').PersonaTheme, 'colors' | 'typography'>> & {
    colors?: Partial<import('../../../core/types/persona').PersonaColors>;
    typography?: Partial<import('../../../core/types/persona').PersonaTheme['typography']>;
  };
};

/**
 * Derives a tailored, cinematic PersonaNoteTheme for any given persona.
 * Looks up direct built-in themes first, falling back gracefully to dynamic
 * generation using the persona's theme color palette, ensuring 100% future-proof compatibility.
 */
export function deriveNoteTheme(persona: PersonaThemeInput): PersonaNoteTheme {
  const builtIn = BUILT_IN_NOTE_THEMES[persona.id];
  if (builtIn) {
    return {
      id: persona.id,
      ...builtIn
    };
  }

  // Dynamic derivation for custom personas or unmapped characters
  const accent = persona.theme?.colors?.accent || '#38bdf8';
  const border = persona.theme?.colors?.border || 'rgba(255, 255, 255, 0.1)';
  const bgBase = persona.theme?.colors?.cardBg || 'rgba(18, 20, 26, 0.95)';
  const badgeLabel = persona.displayName ? `${persona.displayName.toUpperCase()} NOTE` : 'NOTE';

  return {
    id: persona.id,
    name: `${persona.displayName} Signature Theme`,
    badgeLabel,
    bgBase,
    bgGradient: 'linear-gradient(135deg, rgba(28, 30, 38, 0.96) 0%, rgba(14, 16, 22, 0.97) 100%)',
    border: `1px solid ${border}`,
    accent,
    accentSecondary: '#94a3b8',
    accentGlow: `${accent}33`,
    titleFont: persona.theme?.typography?.fontFamilyHeading || '-apple-system, BlinkMacSystemFont, sans-serif',
    titleTracking: 'tracking-wider',
    bodyFont: persona.theme?.typography?.fontFamilyBody || 'var(--font-body, -apple-system, sans-serif)',
    textColor: '#f8fafc',
    textMutedColor: '#cbd5e1',
    fastenerType: 'minimal_satin_strip',
    fastenerColor: 'rgba(255, 255, 255, 0.2)',
    fastenerBorder: '1px solid rgba(255, 255, 255, 0.25)',
    watermarkType: 'monogram',
    ambientShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.7), 0 4px 12px rgba(0, 0, 0, 0.5)',
    dragShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 20px ${accent}40`
  };
}
