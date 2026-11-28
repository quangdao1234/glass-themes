import type { ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { AURORA, EMBER, MATCHA, MATRIX, NEON, OBSIDIAN } from './scenes'

type Anchors = {
  'surface-0': string
  'surface-1': string
  'surface-2': string
  'surface-3': string
  'text-primary': string
  'text-secondary': string
  'text-muted': string
}

type Def = {
  id: string
  name: string
  concept: string
  mode: 'dark' | 'light'
  roles: { accent: string; danger: string; success: string; warning: string; pro: string }
  anchors: Anchors
  scene: string
  svg: string
  glassTint: string
  glassOpacity: number
  // Message surfaces: near-opaque so words stay sharp over the backdrop.
  userBg: `#${string}`
  aiBg: `#${string}`
  border: `#${string}`
  codeTheme?: string
}

const DEFS: Def[] = [
  {
    id: 'aurora',
    name: 'Moonlit Aurora Shore',
    concept: 'Biển đêm, trăng vàng và cực quang trôi',
    mode: 'dark',
    roles: { accent: '#38bdf8', danger: '#f87171', success: '#34d399', warning: '#fbbf24', pro: '#a78bfa' },
    anchors: {
      'surface-0': '#061423',
      'surface-1': '#0a1c2f',
      'surface-2': '#0e243a',
      'surface-3': '#132c45',
      'text-primary': '#eaf6ff',
      'text-secondary': '#bcd3e6',
      'text-muted': '#8fa9bf',
    },
    scene: 'aurora',
    svg: AURORA,
    glassTint: '#04101e',
    glassOpacity: 0.55,
    userBg: '#0b2a44f2',
    aiBg: '#061423eb',
    border: '#38bdf866',
  },
  {
    id: 'matrix',
    name: 'Matrix Digital Rain',
    concept: 'Mưa mã xanh ngọc chảy chậm',
    mode: 'dark',
    roles: { accent: '#34d399', danger: '#f87171', success: '#4ade80', warning: '#facc15', pro: '#2dd4bf' },
    anchors: {
      'surface-0': '#030d0a',
      'surface-1': '#071711',
      'surface-2': '#0b1f18',
      'surface-3': '#10281f',
      'text-primary': '#e8fff4',
      'text-secondary': '#b4e0cb',
      'text-muted': '#84b39c',
    },
    scene: 'matrix',
    svg: MATRIX,
    glassTint: '#020a07',
    glassOpacity: 0.62,
    userBg: '#06261bf2',
    aiBg: '#030d0aeb',
    border: '#34d39966',
  },
  {
    id: 'obsidian',
    name: 'Midnight Obsidian',
    concept: 'Đen tuyền với quầng tím và xanh trôi nhẹ',
    mode: 'dark',
    roles: { accent: '#a78bfa', danger: '#fb7185', success: '#4ade80', warning: '#fbbf24', pro: '#38bdf8' },
    anchors: {
      'surface-0': '#0a0c14',
      'surface-1': '#10131e',
      'surface-2': '#151927',
      'surface-3': '#1b2031',
      'text-primary': '#f1f3fb',
      'text-secondary': '#c3c8da',
      'text-muted': '#959bb0',
    },
    scene: 'obsidian',
    svg: OBSIDIAN,
    glassTint: '#0a0c14',
    glassOpacity: 0.5,
    userBg: '#1d1838f2',
    aiBg: '#0a0c14eb',
    border: '#a78bfa66',
  },
  {
    id: 'neon',
    name: 'Cyber Neon Pulse',
    concept: 'Lưới neon hồng tím và chân trời cyan',
    mode: 'dark',
    roles: { accent: '#22d3ee', danger: '#ff4d8d', success: '#4ade80', warning: '#facc15', pro: '#e879f9' },
    anchors: {
      'surface-0': '#070512',
      'surface-1': '#0d0a1d',
      'surface-2': '#130f27',
      'surface-3': '#191431',
      'text-primary': '#f4f1ff',
      'text-secondary': '#cbc4e6',
      'text-muted': '#9d95bd',
    },
    scene: 'neon',
    svg: NEON,
    glassTint: '#070512',
    glassOpacity: 0.6,
    userBg: '#1f0c38f2',
    aiBg: '#070512eb',
    border: '#22d3ee66',
  },
  {
    id: 'ember',
    name: 'Ember Crimson',
    concept: 'Obsidian ấm, tàn lửa cam đỏ bay lên',
    mode: 'dark',
    roles: { accent: '#fb923c', danger: '#ef4444', success: '#84cc16', warning: '#fbbf24', pro: '#f472b6' },
    anchors: {
      'surface-0': '#120a08',
      'surface-1': '#1a100c',
      'surface-2': '#221510',
      'surface-3': '#2a1a14',
      'text-primary': '#fff1e8',
      'text-secondary': '#e3cbbd',
      'text-muted': '#b59a8b',
    },
    scene: 'ember',
    svg: EMBER,
    glassTint: '#120a08',
    glassOpacity: 0.55,
    userBg: '#34160cf2',
    aiBg: '#120a08eb',
    border: '#fb923c66',
  },
  {
    id: 'matcha',
    name: 'Kyoto Matcha Light',
    concept: 'Giấy kem, đồi trà xanh, cánh anh đào rơi',
    mode: 'light',
    roles: { accent: '#4d7c0f', danger: '#b91c1c', success: '#15803d', warning: '#a16207', pro: '#9d174d' },
    anchors: {
      'surface-0': '#ece9dc',
      'surface-1': '#f3f1e7',
      'surface-2': '#faf8f1',
      'surface-3': '#faf8f1',
      'text-primary': '#1d2a1f',
      'text-secondary': '#3d4a3e',
      'text-muted': '#566357',
    },
    scene: 'matcha',
    svg: MATCHA,
    glassTint: '#f7f4ea',
    glassOpacity: 0.6,
    userBg: '#e4eed3f5',
    aiBg: '#faf8f1f0',
    border: '#4d7c0f55',
  },
]

function style(d: Def): ThemeStyle {
  return {
    UserMessage: {
      color: 'text-primary',
      backgroundColor: d.userBg,
      borderColor: d.border,
      borderWidth: 1,
      radius: 16,
      paddingX: 16,
      paddingY: 12,
      shadow: { y: 4, blur: 16, color: d.mode === 'dark' ? '#00000066' : '#1d2a1f22' },
    },
    AssistantMessage: {
      color: 'text-primary',
      backgroundColor: d.aiBg,
      borderColor: d.mode === 'dark' ? '#ffffff14' : '#1d2a1f14',
      borderWidth: 1,
      radius: 14,
      paddingX: 18,
      paddingY: 14,
    },
    ToolUse: {
      backgroundColor: d.aiBg,
      radius: 8,
      paddingX: 10,
      paddingY: 4,
    },
  }
}

export type Preset = {
  id: string
  name: string
  concept: string
  scene: string
  svg: string
  look: ThemeSetArgs
  plain: ThemeSetArgs
  problems: string[]
}

export const PRESETS: Preset[] = DEFS.map(d => {
  const half = { gray: { anchors: d.anchors } }
  const { theme, problems } = makeColors({
    label: d.name,
    id: `glass-themes-${d.id}`,
    roles: d.roles,
    only: d.mode,
    ...(d.mode === 'dark' ? { dark: half } : { light: half }),
  })
  const plain: ThemeSetArgs = {
    colors: theme,
    backdrop: { scene: d.scene, glass: { blur: 18, tint: d.glassTint, opacity: d.glassOpacity } },
  }

  return {
    id: d.id,
    name: d.name,
    concept: d.concept,
    scene: d.scene,
    svg: d.svg,
    plain,
    look: { ...plain, style: style(d) },
    problems,
  }
})

export function findPreset(query: string): Preset | undefined {
  const q = query.trim().toLowerCase().replace(/\s+/g, '')
  if (q === '') {
    return undefined
  }

  return (
    PRESETS.find(p => p.id === q) ??
    PRESETS.find(p => p.name.toLowerCase().replace(/\s+/g, '').includes(q)) ??
    PRESETS.find(p => p.id.startsWith(q))
  )
}
