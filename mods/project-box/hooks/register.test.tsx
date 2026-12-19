import { test, expect } from 'claude-code/testing'

const BAND = {
  rows: [],
  hasSurvey: false,
  isWorking: false,
  maxRows: 30,
  bodyColumns: 160,
  scroll: { offset: 0, bodyRows: 30 },
  view: {},
} as const

test('a category and a project open and close', async ($, on) => {
  on('ui.render', { component: 'AbovePromptList' }, () => ({ type: 'Box', props: {}, children: [] }) as never)
  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({
      plugin: 'project-box', surface, component: 'AbovePromptList', props: BAND as never,
      viewport: { columns: 200, rows: 60, isFullscreen: true },
    })
    expect(await ui.find({ key: 'p:booking' })).toBeUndefined()
    await ui.press({ key: 'cat:web' })
    expect(await ui.find({ key: 'p:booking' })).toBeDefined()
    await ui.press({ key: 'p:booking' })
    expect(await ui.find({ type: 'Text', text: /example\.com/ })).toBeDefined()
    await ui.press({ key: 'close' })
    expect(await ui.find({ key: 'p:booking' })).toBeUndefined()
    await ui.unmount()
  }
})

test('on a narrow terminal the card stacks into a row of category buttons', async ($, on) => {
  on('ui.render', { component: 'AbovePromptList' }, () => ({ type: 'Box', props: {}, children: [] }) as never)
  const ui = await $.ui.mount({
    plugin: 'project-box', surface: 'terminal', component: 'AbovePromptList', props: { ...BAND, bodyColumns: 50 } as never,
    viewport: { columns: 50, rows: 40, isFullscreen: false },
  })
  expect(await ui.find({ key: 'close' })).toBeUndefined()
  await ui.press({ key: 'cat:web' })
  expect(await ui.find({ key: 'p:booking' })).toBeDefined()
  await ui.press({ key: 'cat:web' })
  expect(await ui.find({ key: 'p:booking' })).toBeUndefined()
  await ui.unmount()
})
