import type { EngineInterface, Register } from 'claude-code'

import { findPreset, PRESETS, type Preset } from './presets'

const KEY = 'preset'
const DEFAULT = 'aurora'

async function apply($: EngineInterface, preset: Preset): Promise<string | undefined> {
  const unpainted = preset.problems.find(line => line.startsWith("Desktop won't paint"))
  if (unpainted !== undefined) {
    $.ui.log(`${preset.name}: ${unpainted}`)
  }
  let set
  try {
    set = await $.theme.set(preset.look)
  } catch (error) {
    // An older build without `style`: keep the colors and the scene.
    $.ui.log(String(error))
    set = await $.theme.set(preset.plain)
  }

  return set.isDrawn ? undefined : set.reason
}

function list(current: string): string {
  return PRESETS.map(p => `${p.id === current ? '●' : '○'} ${p.id.padEnd(9)} ${p.name} — ${p.concept}`).join('\n')
}

async function run($: EngineInterface, args: string): Promise<{ text: string }> {
  const current = String((await $.store.get(KEY)) ?? DEFAULT)
  const arg = args.trim()

  if (arg === '' || arg === 'list') {
    return { text: `Giao diện hiện có (gõ /glass <tên> để đổi):\n${list(current)}` }
  }
  if (arg === 'next') {
    const i = PRESETS.findIndex(p => p.id === current)
    const preset = PRESETS[(i + 1) % PRESETS.length]!
    await $.store.set(KEY, preset.id)
    const reason = await apply($, preset)

    return { text: `Đã đổi sang ${preset.name}.${reason ? ` (${reason})` : ''}` }
  }
  if (arg === 'off') {
    await $.theme.clear()

    return { text: 'Đã tắt giao diện glass. Gõ /glass <tên> để bật lại.' }
  }

  const preset = findPreset(arg)
  if (preset === undefined) {
    return { text: `Không có giao diện "${arg}".\n${list(current)}` }
  }
  await $.store.set(KEY, preset.id)
  const reason = await apply($, preset)

  return { text: `Đã đổi sang ${preset.name} — ${preset.concept}.${reason ? ` (${reason})` : ''}` }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'glass',
      description: 'Đổi giao diện glass: /glass aurora | matrix | obsidian | neon | ember | matcha',
    })
    const saved = String((await $.store.get(KEY)) ?? DEFAULT)
    const preset = findPreset(saved) ?? PRESETS[0]!
    const reason = await apply($, preset)
    if (reason !== undefined) {
      $.ui.status(reason)
    }

    return next(e)
  })

  on('command.run', { command: 'glass' }, async ($, e) => {
    return run($, e.args).catch(error => ({ text: `Không đổi được giao diện: ${String(error)}` }))
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const preset = PRESETS.find(p => p.scene === e.props.scene)
    if (preset === undefined) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={preset.svg} alt={preset.name} isInteractive />
  })
}
