export interface Reserved {
  bottom: number
  end: number
  start: number
  top: number
}

export function revealCell(root: HTMLElement, cell: HTMLElement, reserved: Reserved): void {
  const box = root.getBoundingClientRect()
  const target = cell.getBoundingClientRect()
  const rtl = getComputedStyle(root).direction === 'rtl'
  const left = box.left + root.clientLeft + (rtl ? reserved.end : reserved.start)
  const right =
    box.left + root.clientLeft + root.clientWidth - (rtl ? reserved.start : reserved.end)
  const top = box.top + root.clientTop + reserved.top
  const bottom = box.top + root.clientTop + root.clientHeight - reserved.bottom

  if (!cell.dataset.pinned) {
    if (target.left < left) root.scrollLeft -= left - target.left
    else if (target.right > right)
      root.scrollLeft += Math.min(target.right - right, target.left - left)
  }
  if (cell.dataset.row !== '-1') {
    if (target.top < top) root.scrollTop -= top - target.top
    else if (target.bottom > bottom) root.scrollTop += target.bottom - bottom
  }
}
