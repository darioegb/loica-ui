import { readdirSync } from 'node:fs'
import path from 'node:path'
import { buildCssUnits, unitLayerOrder } from '../../scripts/component-css'

const srcDir = path.join(__dirname, '..')

describe('css of each component', () => {
  it('has one unit for every folder of components with CSS modules', async () => {
    const units = await buildCssUnits(srcDir)
    const folders = ['form', 'interaction', 'layout', 'navigation', 'overlay', 'presentation', 'utility']
      .flatMap((category) => {
        const dir = path.join(srcDir, 'components', category)
        return readdirSync(dir, { withFileTypes: true })
          .filter((entry) => entry.isDirectory() && entry.name !== 'shared')
          .map((entry) => ({ name: entry.name, dir: path.join(dir, entry.name) }))
      })
      .filter(({ dir }) => readdirSync(dir).some((file) => file.endsWith('.module.css')))
    for (const { name } of folders) expect(Object.keys(units)).toContain(name)
    expect(Object.keys(units)).toEqual(
      expect.arrayContaining(['tag', 'picker-panel', 'picker-trigger']),
    )
  })

  it('brings the CSS of the components a component renders', async () => {
    const units = await buildCssUnits(srcDir)
    expect(units.button.imports).toEqual(['loader'])
    expect(units.datepicker.imports).toEqual(
      expect.arrayContaining(['button', 'input', 'picker-panel', 'picker-trigger']),
    )
    expect(units.paginator.imports).toEqual(expect.arrayContaining(['button', 'select', 'chip']))
    expect(units.select.imports).toEqual(expect.arrayContaining(['chip', 'tag']))
    expect(units.drawer.imports).toEqual(['heading', 'modal'])
    expect(units.alert.imports).toEqual(['tag'])
    expect(units.pageheader.imports).toEqual(['heading', 'text'])
    expect(units.table.imports).toEqual(expect.arrayContaining(['emptystate', 'loader']))
  })

  it('does not drag the whole library into a leaf component', async () => {
    const units = await buildCssUnits(srcDir)
    expect(units.tooltip.imports).toEqual([])
    expect(units.skeleton.imports).toEqual([])
    expect(units.checkbox.imports).toEqual([])
  })

  it('never imports itself', async () => {
    const units = await buildCssUnits(srcDir)
    for (const [name, unit] of Object.entries(units)) expect(unit.imports).not.toContain(name)
  })

  it('puts a unit in a deeper sublayer than every unit it imports, so a repeated import cannot override it', async () => {
    const units = await buildCssUnits(srcDir)
    for (const unit of Object.values(units)) {
      for (const dependency of unit.imports) expect(unit.depth).toBeGreaterThan(units[dependency].depth)
    }
    expect(units.loader.depth).toBe(0)
    expect(units.paginator.depth).toBeGreaterThan(units.button.depth)
  })

  it('declares every sublayer, in order, up to the deepest unit', async () => {
    const units = await buildCssUnits(srcDir)
    const deepest = Math.max(...Object.values(units).map((unit) => unit.depth))
    const declared = unitLayerOrder(units).match(/loica\.d\d+/g)
    expect(declared).toEqual(Array.from({ length: deepest + 1 }, (_, depth) => `loica.d${depth}`))
  })
})
