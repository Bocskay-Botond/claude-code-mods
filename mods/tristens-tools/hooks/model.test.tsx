import { expect, test } from 'claude-code/testing'

test('model and effort picked in the tools pane reach the request', async ($, on) => {
  const sent: { model: string; effort?: unknown }[] = []
  on('turn.step', async function* (_$, e) {
    sent.push({ model: e.model, effort: e.effort })
    return { turnId: e.turnId, index: e.index, answer: '', toolUses: [], stopReason: 'end_turn', usage: null } as never
  })
  const ui = await $.ui.mount({ plugin: 'tristens-tools', surface: 'terminal', component: 'Pane', requestId: 'tools', props: {} } as never)
  await ui.press({ key: 'm-sonnet' })
  await ui.press({ key: 'e-high' })
  await ui.unmount()
  for await (const _ of $.turn.step({ turnId: 't', index: 0, model: 'claude-opus-5-5', effort: 'medium', messageCount: 1 })) void _
  expect(sent.at(-1)).toEqual({ model: 'claude-sonnet-5-6', effort: 'high' })
})

test('every model button sends its own version', async ($, on) => {
  const sent: string[] = []
  on('turn.step', async function* (_$, e) {
    sent.push(e.model)
    return { turnId: e.turnId, index: e.index, answer: '', toolUses: [], stopReason: 'end_turn', usage: null } as never
  })
  const ui = await $.ui.mount({ plugin: 'tristens-tools', surface: 'terminal', component: 'Pane', requestId: 'tools', props: { bodyColumns: 100 } } as never)
  for (const [key, id] of [['m-opus55', 'claude-opus-5-5'], ['m-opus', 'claude-opus-5-6'], ['m-sonnet55', 'claude-sonnet-5-5']] as const) {
    await ui.press({ key })
    for await (const _ of $.turn.step({ turnId: 't', index: 0, model: 'claude-haiku-5-5', effort: 'medium', messageCount: 1 })) void _
    expect(sent.at(-1)).toBe(id)
  }
  await ui.unmount()
})

const recordModels = (on: any) => {
  const sent: string[] = []
  on('turn.step', async function* (_$: unknown, e: any) {
    sent.push(e.model)
    return { turnId: e.turnId, index: e.index, answer: '', toolUses: [], stopReason: 'end_turn', usage: null } as never
  })
  return sent
}

test('a session on a newer model is not switched to the version in the list', async ($, on) => {
  const sent = recordModels(on)
  on('session.model', () => ({ value: 'claude-opus-9-9' }) as never)
  on('session.usage', () => ({ value: { rateLimits: [], context: { percent: 0 } } }) as never)
  on('store.get', () => ({ value: undefined }) as never)
  on('clock.every', () => ({ value: undefined }) as never)
  on('command.register', () => ({ value: undefined }) as never)
  on('clock.now', () => ({ value: 0 }) as never)
  on('session.start', () => ({ cwd: '/tmp' }) as never)
  await $.session.start({ source: 'startup', cwd: '/tmp' } as never)
  for await (const _ of $.turn.step({ turnId: 't', index: 0, model: 'claude-opus-9-9', effort: 'medium', messageCount: 1 })) void _
  expect(sent.at(-1)).toBe('claude-opus-9-9')
})

test('subagents keep their own model unless helpers are Fast & Cheap', async ($, on) => {
  const sent = recordModels(on)
  const step = { turnId: 't', index: 0, model: 'claude-sonnet-5-6', effort: 'medium', messageCount: 1, agentId: 'a1' } as never
  const ui = await $.ui.mount({ plugin: 'tristens-tools', surface: 'terminal', component: 'Pane', requestId: 'tools', props: {} } as never)
  await ui.press({ key: 'm-opus' })
  for await (const _ of $.turn.step(step)) void _
  expect(sent.at(-1)).toBe('claude-haiku-5-5')
  await ui.press({ key: 'helper' })
  for await (const _ of $.turn.step(step)) void _
  expect(sent.at(-1)).toBe('claude-sonnet-5-6')
  await ui.unmount()
})
