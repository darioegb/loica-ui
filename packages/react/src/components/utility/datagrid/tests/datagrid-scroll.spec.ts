import { revealCell } from '../datagrid-scroll'

const rect = (left: number, top: number, width: number, height: number): DOMRect =>
  ({ bottom: top + height, height, left, right: left + width, top, width }) as DOMRect

function setup(
  cell: DOMRect,
  { dir = 'ltr', pinned, row = '3' }: { dir?: string; pinned?: string; row?: string } = {},
) {
  const root = document.createElement('div')
  root.style.direction = dir
  Object.defineProperties(root, {
    clientHeight: { value: 300 },
    clientWidth: { value: 600 },
  })
  root.getBoundingClientRect = () => rect(0, 0, 600, 300)
  const item = document.createElement('div')
  item.dataset.row = row
  if (pinned) item.dataset.pinned = pinned
  item.getBoundingClientRect = () => cell
  root.scrollLeft = 100
  root.scrollTop = 100
  return { item, root }
}

const reserved = { bottom: 0, end: 50, start: 40, top: 40 }

describe('revealCell', () => {
  it('leaves a visible cell alone', () => {
    const { item, root } = setup(rect(100, 100, 100, 40))
    revealCell(root, item, reserved)
    expect([root.scrollLeft, root.scrollTop]).toEqual([100, 100])
  })

  it('scrolls back to a cell hidden under the start and the header', () => {
    const { item, root } = setup(rect(10, 10, 100, 40))
    revealCell(root, item, reserved)
    expect(root.scrollLeft).toBe(70)
    expect(root.scrollTop).toBe(70)
  })

  it('scrolls forward to a cell past the end and the bottom', () => {
    const { item, root } = setup(rect(520, 280, 100, 40))
    revealCell(root, item, reserved)
    expect(root.scrollLeft).toBe(100 + 70)
    expect(root.scrollTop).toBe(120)
  })

  it('aligns a cell wider than the space to its start edge', () => {
    const { item, root } = setup(rect(300, 100, 600, 40))
    revealCell(root, item, reserved)
    expect(root.scrollLeft).toBe(100 + 260)
  })

  it('never scrolls a pinned cell sideways or the header up and down', () => {
    const { item, root } = setup(rect(10, -50, 30, 40), { pinned: 'start', row: '-1' })
    revealCell(root, item, reserved)
    expect([root.scrollLeft, root.scrollTop]).toEqual([100, 100])
  })

  it('reserves the end at the start of a right to left grid', () => {
    const { item, root } = setup(rect(10, 100, 30, 40), { dir: 'rtl' })
    root.style.direction = 'rtl'
    document.body.append(root)
    revealCell(root, item, reserved)
    expect(root.scrollLeft).toBe(100 - 40)
    root.remove()
  })
})
