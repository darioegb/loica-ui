import type { CSSProperties, ReactNode } from 'react'
import { fractionOf } from './slider-math'
import type { SliderState } from './slider-types'
import styles from './slider.module.css'
import { Styles } from '../../../overlay/styles'

interface SliderMarksProps {
  state: SliderState
}

export function SliderMarks({ state }: Readonly<SliderMarksProps>): ReactNode {
  const { isStyled, marks, max, min, values } = state
  if (marks.length === 0)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )

  const lower = values.length > 1 ? Math.min(...values) : min
  const upper = Math.max(...values)

  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={isStyled ? styles.marks : undefined}
        data-loica-slider-marks=""
      >
        {marks.map((mark) => (
          <span
            className={isStyled ? styles.mark : undefined}
            data-active={mark.value > lower && mark.value < upper ? '' : undefined}
            data-edge={mark.value <= min || mark.value >= max ? '' : undefined}
            data-loica-slider-mark-item=""
            key={mark.value}
            style={{ '--slider-mark': fractionOf(mark.value, min, max) } as CSSProperties}
          >
            {mark.label === undefined ? null : (
              <span
                className={isStyled ? styles.markLabel : undefined}
                data-loica-slider-mark-label=""
              >
                {mark.label}
              </span>
            )}
          </span>
        ))}
      </span>
    </>
  )
}
