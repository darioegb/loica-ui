// A popup of the library is `position: fixed`, so an ancestor with a transform (or a filter, a perspective, a
// containment) becomes its containing block and the popup opens far from its trigger. Storybook wraps the
// examples of a docs page in such a box, and has moved it between releases, so this reads the docs pages of the
// static build (`storybook-static`), or a running Storybook with `--url`, and fails when:
//   - an ancestor of an example makes a containing block for fixed elements, on any docs page;
//   - the popup of the DatePicker or the TimePicker, opened in its docs page, is not next to its trigger.
//
//   node scripts/check-popups.mjs
//   node scripts/check-popups.mjs --url http://localhost:6006
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { serveStatic } from './serve-static.mjs'

const staticDir = fileURLToPath(new URL('../storybook-static', import.meta.url))
const RENDER_TIMEOUT = 15_000
const MAX_DISTANCE = 60
const OPENED_IN_DOCS = ['components-datepicker--docs', 'components-timepicker--docs']

const urlFlag = process.argv.indexOf('--url')
const remoteUrl = urlFlag === -1 ? undefined : process.argv[urlFlag + 1]
const server = remoteUrl ? undefined : await serveStatic(staticDir)
const baseUrl = remoteUrl?.replace(/\/$/, '') ?? `http://127.0.0.1:${server.address().port}`

const index = await (await fetch(`${baseUrl}/index.json`)).json()
const pages = Object.values(index.entries)
  .filter((entry) => entry.type === 'docs' && entry.id.startsWith('components-'))
  .map((entry) => entry.id)

const browser = await chromium.launch()
const page = await (
  await browser.newContext({ reducedMotion: 'reduce', viewport: { height: 900, width: 1280 } })
).newPage()
const failures = []

function containingBlocks() {
  const found = new Set()
  for (const story of document.querySelectorAll('.sb-story')) {
    for (let node = story; node && node !== document.documentElement; node = node.parentElement) {
      const style = getComputedStyle(node)
      const makesBlock =
        style.transform !== 'none' ||
        style.perspective !== 'none' ||
        style.filter !== 'none' ||
        style.backdropFilter !== 'none' ||
        /transform|perspective|filter/.test(style.willChange) ||
        /paint|layout|strict|content/.test(style.contain)
      if (makesBlock)
        found.add(`${node.tagName.toLowerCase()}.${String(node.className).split(' ')[0]}`)
    }
  }
  return [...found]
}

// The popup is placed after it opens and again when the page scrolls, so it is read once it stops moving.
async function settledBox(locator) {
  let previous
  for (let attempt = 0; attempt < 40; attempt++) {
    const box = await locator.boundingBox()
    if (box && previous && box.x === previous.x && box.y === previous.y) return box
    previous = box
    await page.waitForTimeout(100)
  }
  return previous
}

// The examples above the one to open mount while the page loads and move it, and a popup that opens before
// that is placed for where its trigger was.
async function waitForLayout() {
  let previous = 0
  let steady = 0
  for (let attempt = 0; attempt < 100 && steady < 5; attempt++) {
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    steady = height === previous ? steady + 1 : 0
    previous = height
    await page.waitForTimeout(200)
  }
}

async function openPopup() {
  await waitForLayout()
  const field = page.locator('.docs-story input').first()
  await field.scrollIntoViewIfNeeded()
  await field.locator('xpath=..').locator('button').last().click()
  const popup = page.locator('[role="dialog"][data-open]:not([data-inline])').first()
  await popup.waitFor({ timeout: RENDER_TIMEOUT })
  const after = await settledBox(popup)
  const before = await settledBox(field)
  const distance = Math.min(
    Math.abs(after.y - (before.y + before.height)),
    Math.abs(after.y + after.height - before.y),
  )
  await page.keyboard.press('Escape')
  return Math.round(distance)
}

try {
  for (const id of pages) {
    await page.goto(`${baseUrl}/iframe.html?id=${id}&viewMode=docs`)
    await page.waitForSelector('.sb-story', { timeout: RENDER_TIMEOUT }).catch(() => undefined)
    const blocks = await page.evaluate(containingBlocks)
    if (blocks.length > 0)
      failures.push(
        `${id}: ${blocks.join(', ')} would make a fixed popup open away from its trigger`,
      )
    if (OPENED_IN_DOCS.includes(id)) {
      const distance = await openPopup()
      if (distance > MAX_DISTANCE)
        failures.push(`${id}: the popup opens ${distance}px from its trigger`)
    }
  }
} finally {
  await browser.close()
  server?.close()
}

if (failures.length > 0) {
  console.error(
    `\n${failures.length} problem(s):\n${failures.map((line) => `  ${line}`).join('\n')}`,
  )
  process.exit(1)
}
console.log(`Popups open next to their trigger on ${pages.length} docs pages.`)
