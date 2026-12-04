import { act, fireEvent, render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { createRef, type CSSProperties } from 'react'
import {
  Carousel,
  CarouselDot,
  CarouselDots,
  CarouselNext,
  CarouselPrev,
  CarouselSlide,
  CarouselSlides,
} from '..'

beforeEach(() => {
  Element.prototype.scrollTo = vi.fn()
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    addEventListener: () => undefined,
    matches: false,
    media: query,
    removeEventListener: () => undefined,
  }))
})

const slides = (count = 3): React.ReactNode => (
  <CarouselSlides>
    {Array.from({ length: count }, (_, position) => (
      <CarouselSlide key={position}>Slide {position + 1}</CarouselSlide>
    ))}
  </CarouselSlides>
)

const tabs = (): HTMLElement[] => screen.getAllByRole('tab')

describe('CarouselDot', () => {
  it('builds one dot per slide when the dots have no children', () => {
    render(
      <Carousel aria-label="x">
        {slides()}
        <CarouselDots />
      </Carousel>,
    )
    expect(tabs()).toHaveLength(3)
    expect(tabs()[0]).toHaveAttribute('data-loica-carousel-dot')
    expect(tabs()[0]).toHaveAttribute('aria-label', 'Slide 1 of 3')
    expect(tabs()[0]).toHaveAttribute('aria-selected', 'true')
    expect(tabs()[0]).toHaveAttribute('data-active')
    expect(tabs()[1]).toHaveAttribute('aria-selected', 'false')
    expect(tabs()[1]).not.toHaveAttribute('data-active')
  })

  it('takes the class, the style and the ref', () => {
    const ref = createRef<HTMLButtonElement>()
    const style: CSSProperties = { opacity: 0.5 }
    render(
      <Carousel aria-label="x">
        {slides(2)}
        <CarouselDots>
          <CarouselDot className="mine" ref={ref} style={style} />
          <CarouselDot />
        </CarouselDots>
      </Carousel>,
    )
    expect(tabs()[0]).toHaveClass('dot', 'mine')
    expect(tabs()[0]).toHaveStyle({ opacity: '0.5' })
    expect(ref.current).toBe(tabs()[0])
  })

  it('renders a dot for each slide from a function', () => {
    render(
      <Carousel aria-label="x">
        {slides()}
        <CarouselDots>
          {(position) => <CarouselDot className={`dot-${position}`}>{position + 1}</CarouselDot>}
        </CarouselDots>
      </Carousel>,
    )
    expect(tabs().map((tab) => tab.textContent)).toEqual(['1', '2', '3'])
    expect(tabs()[2]).toHaveClass('dot-2')
  })

  it('finds its position when it is wrapped in a component of its own', async () => {
    function Mine(): React.ReactNode {
      return <CarouselDot className="wrapped" />
    }
    render(
      <Carousel aria-label="x">
        {slides(2)}
        <CarouselDots>
          <Mine />
          <Mine />
        </CarouselDots>
      </Carousel>,
    )
    await userEvent.click(tabs()[1])
    expect(tabs()[1]).toHaveAttribute('aria-selected', 'true')
    expect(tabs()[1]).toHaveClass('wrapped')
  })

  it('goes to its slide, after the onClick of the user', async () => {
    const onClick = vi.fn()
    render(
      <Carousel aria-label="x">
        {slides()}
        <CarouselDots>
          {(position) => <CarouselDot onClick={position === 1 ? onClick : undefined} />}
        </CarouselDots>
      </Carousel>,
    )
    await userEvent.click(tabs()[1])
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(tabs()[1]).toHaveAttribute('aria-selected', 'true')
  })

  it('stays on the slide when onClick prevents the default', async () => {
    render(
      <Carousel aria-label="x">
        {slides()}
        <CarouselDots>
          {() => <CarouselDot onClick={(event) => event.preventDefault()} />}
        </CarouselDots>
      </Carousel>,
    )
    await userEvent.click(tabs()[1])
    expect(tabs()[0]).toHaveAttribute('aria-selected', 'true')
  })

  it('moves with the arrow keys, after the onKeyDown of the user', async () => {
    const onKeyDown = vi.fn()
    render(
      <Carousel aria-label="x">
        {slides()}
        <CarouselDots>{() => <CarouselDot onKeyDown={onKeyDown} />}</CarouselDots>
      </Carousel>,
    )
    tabs()[0].focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(onKeyDown).toHaveBeenCalled()
    expect(tabs()[1]).toHaveFocus()
    expect(tabs()[1]).toHaveAttribute('aria-selected', 'true')
  })

  it('leaves the keys alone when onKeyDown prevents the default', async () => {
    render(
      <Carousel aria-label="x">
        {slides()}
        <CarouselDots>
          {() => <CarouselDot onKeyDown={(event) => event.preventDefault()} />}
        </CarouselDots>
      </Carousel>,
    )
    tabs()[0].focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(tabs()[0]).toHaveFocus()
  })

  it('carries the structure of the dot without the Loica classes when unstyled', () => {
    render(
      <Carousel aria-label="x" variant="unstyled">
        {slides(2)}
        <CarouselDots>
          <CarouselDot className="mine" />
          <CarouselDot />
        </CarouselDots>
      </Carousel>,
    )
    expect(tabs()[0].className).toBe('mine')
    expect(screen.getByRole('tablist').className).toBe('')
  })

  it('throws outside the dots and outside the carousel', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    expect(() =>
      render(
        <Carousel aria-label="x">
          <CarouselDot />
        </Carousel>,
      ),
    ).toThrow('CarouselDot must be used within a <CarouselDots>')
    expect(() => render(<CarouselDot />)).toThrow('CarouselDot must be used within a <Carousel>')
    error.mockRestore()
  })
})

describe('CarouselPrev and CarouselNext', () => {
  it('carry their own data attribute', () => {
    render(
      <Carousel aria-label="x">
        {slides()}
        <CarouselPrev />
        <CarouselNext />
      </Carousel>,
    )
    const [prev, next] = screen.getAllByRole('button')
    expect(prev).toHaveAttribute('data-loica-carousel-prev')
    expect(prev).not.toHaveAttribute('data-loica-carousel-next')
    expect(next).toHaveAttribute('data-loica-carousel-next')
    expect(next).not.toHaveAttribute('data-loica-carousel-prev')
  })
})

describe('swiping from the arrows', () => {
  const setup = (props: Partial<React.ComponentProps<typeof Carousel>> = {}) => {
    render(
      <Carousel aria-label="x" defaultIndex={1} {...props}>
        {slides(4)}
        <CarouselPrev />
        <CarouselNext />
      </Carousel>,
    )
    const [prev, next] = screen.getAllByRole('button')
    const active = (): number =>
      Array.from(screen.getAllByRole('tabpanel', { hidden: true })).findIndex(
        (panel) => !panel.hasAttribute('inert'),
      )
    const swipe = (
      button: HTMLElement,
      [dx, dy]: [number, number],
      pointerType = 'touch',
    ): void => {
      fireEvent.pointerDown(button, { clientX: 100, clientY: 100, pointerType })
      fireEvent.pointerUp(button, { clientX: 100 + dx, clientY: 100 + dy, pointerType })
    }
    return { active, next, prev, swipe }
  }

  it('moves forward with a swipe towards the start, from either button', () => {
    const { active, next, prev, swipe } = setup()
    swipe(next, [-60, 4])
    expect(active()).toBe(2)
    swipe(prev, [-60, 0])
    expect(active()).toBe(3)
  })

  it('moves back with a swipe towards the end', () => {
    const { active, next, swipe } = setup()
    swipe(next, [60, 0])
    expect(active()).toBe(0)
  })

  it('reverses the swipe in a right-to-left context', () => {
    const { active, next, swipe } = setup()
    document.documentElement.dir = 'rtl'
    try {
      swipe(next, [-60, 0])
      expect(active()).toBe(0)
    } finally {
      document.documentElement.removeAttribute('dir')
    }
  })

  it('follows the vertical axis in a vertical carousel', () => {
    const { active, next, swipe } = setup({ orientation: 'vertical' })
    swipe(next, [0, -60])
    expect(active()).toBe(2)
    swipe(next, [60, 0])
    expect(active()).toBe(2)
  })

  it('ignores a short move, a mostly crosswise one and a mouse drag', () => {
    const { active, next, swipe } = setup()
    swipe(next, [-10, 0])
    swipe(next, [-40, 80])
    swipe(next, [-60, 0], 'mouse')
    expect(active()).toBe(1)
  })

  it('ignores a cancelled touch', () => {
    const { active, next } = setup()
    fireEvent.pointerDown(next, { clientX: 100, clientY: 100, pointerType: 'touch' })
    fireEvent.pointerCancel(next)
    fireEvent.pointerUp(next, { clientX: 20, clientY: 100, pointerType: 'touch' })
    expect(active()).toBe(1)
  })

  it('does not swipe with the buttons outside the slides', () => {
    const { active, next, swipe } = setup({ controls: 'inline' })
    swipe(next, [-60, 0])
    expect(active()).toBe(1)
  })

  it('does not turn the swipe into a click on the button, and a tap still works', () => {
    const { active, next, swipe } = setup()
    swipe(next, [-60, 0])
    fireEvent.click(next)
    expect(active()).toBe(2)
    fireEvent.pointerDown(next, { clientX: 100, clientY: 100, pointerType: 'touch' })
    fireEvent.pointerUp(next, { clientX: 102, clientY: 100, pointerType: 'touch' })
    fireEvent.click(next)
    expect(active()).toBe(3)
  })

  describe('following the finger', () => {
    const drag = (
      button: HTMLElement,
      moves: Array<[number, number]>,
      end: [number, number] = moves[moves.length - 1],
    ): void => {
      fireEvent.pointerDown(button, { clientX: 100, clientY: 100, pointerType: 'touch' })
      moves.forEach(([dx, dy]) =>
        fireEvent.pointerMove(button, {
          clientX: 100 + dx,
          clientY: 100 + dy,
          pointerType: 'touch',
        }),
      )
      fireEvent.pointerUp(button, {
        clientX: 100 + end[0],
        clientY: 100 + end[1],
        pointerType: 'touch',
      })
    }
    const strip = (): HTMLElement =>
      document.querySelector<HTMLElement>('[data-loica-carousel-slides]')!
    let left = 0
    beforeEach(() => {
      left = 200
      Object.defineProperty(HTMLElement.prototype, 'scrollLeft', {
        configurable: true,
        get: () => left,
        set: (value: number) => {
          left = value
        },
      })
      Object.defineProperty(HTMLElement.prototype, 'scrollTop', {
        configurable: true,
        get: () => 0,
        set: () => undefined,
      })
    })
    afterEach(() => {
      Reflect.deleteProperty(HTMLElement.prototype, 'scrollLeft')
      Reflect.deleteProperty(HTMLElement.prototype, 'scrollTop')
    })

    it('scrolls the slides with the finger and turns the snapping off while it drags', () => {
      const { next } = setup()
      fireEvent.pointerDown(next, { clientX: 100, clientY: 100, pointerType: 'touch' })
      fireEvent.pointerMove(next, { clientX: 95, clientY: 100, pointerType: 'touch' })
      expect(left).toBe(200)
      expect(strip().style.scrollSnapType).toBe('')
      fireEvent.pointerMove(next, { clientX: 60, clientY: 100, pointerType: 'touch' })
      expect(left).toBe(240)
      expect(strip().style.scrollSnapType).toBe('none')
      fireEvent.pointerMove(next, { clientX: 130, clientY: 100, pointerType: 'touch' })
      expect(left).toBe(170)
    })

    it('settles on the next slide and gives the snapping back when the scroll ends', () => {
      const { active, next } = setup()
      drag(next, [[-60, 0]])
      expect(active()).toBe(2)
      expect(Element.prototype.scrollTo).toHaveBeenCalledWith(
        expect.objectContaining({ left: expect.any(Number) }),
      )
      expect(strip().style.scrollSnapType).toBe('none')
      fireEvent(strip(), new Event('scrollend'))
      expect(strip().style.scrollSnapType).toBe('')
    })

    it('gives the snapping back after a moment when the browser sends no scrollend', () => {
      vi.useFakeTimers()
      try {
        const { next } = setup()
        drag(next, [[-60, 0]])
        expect(strip().style.scrollSnapType).toBe('none')
        act(() => {
          vi.advanceTimersByTime(700)
        })
        expect(strip().style.scrollSnapType).toBe('')
      } finally {
        vi.useRealTimers()
      }
    })

    it('goes back to the slide it started on when the drag is short', () => {
      const { active, next } = setup()
      drag(next, [[-15, 0]])
      expect(active()).toBe(1)
      expect(Element.prototype.scrollTo).toHaveBeenCalled()
      expect(next).toBeEnabled()
    })

    it('does not click the button after a drag', () => {
      const { active, next } = setup()
      drag(next, [[-15, 0]])
      fireEvent.click(next)
      expect(active()).toBe(1)
    })

    it('goes back to the slide it started on when the browser cancels the touch', () => {
      const { active, next } = setup()
      fireEvent.pointerDown(next, { clientX: 100, clientY: 100, pointerType: 'touch' })
      fireEvent.pointerMove(next, { clientX: 40, clientY: 100, pointerType: 'touch' })
      fireEvent.pointerCancel(next)
      expect(active()).toBe(1)
      expect(Element.prototype.scrollTo).toHaveBeenCalled()
    })

    it('follows the vertical axis in a vertical carousel', () => {
      const { active, next } = setup({ orientation: 'vertical' })
      drag(next, [[0, -60]])
      expect(active()).toBe(2)
      expect(left).toBe(200)
    })

    it('stays on the first slide when it is dragged back', () => {
      const first = setup({ defaultIndex: 0 })
      drag(first.prev, [[60, 0]])
      expect(first.active()).toBe(0)
    })

    it('takes the snapping back at once when a new touch starts before the old one settles', () => {
      const { next } = setup()
      drag(next, [[-60, 0]])
      expect(strip().style.scrollSnapType).toBe('none')
      fireEvent.pointerDown(next, { clientX: 100, clientY: 100, pointerType: 'touch' })
      expect(strip().style.scrollSnapType).toBe('')
    })
  })
})
