import type { StoryObj, Meta } from '@storybook/react-vite'
import { useState } from 'react'
import { defaultTheme } from '../../../../theme'
import { Field } from '../../field'
import { RadioGroup } from '../../radio'
import { RadioCard } from '..'

const colorSchemes = Object.keys(defaultTheme.colors)

/**
 * An option to choose out of a few, shown as a card with a title, a description and room for a price.
 * Use it inside a `RadioGroup` when a word is not enough to decide: a shipping method, a plan, a type of invoice. For
 * short options use a `Radio`, or a `SegmentedControl`.
 *
 * The whole card is the target, and it holds a native radio, so the arrow keys, the forms and the `RadioGroup` work as
 * they do with a `Radio`. The group keeps the value and gives the cards their **size**, **colorScheme**, **variant**
 * and state. The circle is always there, so the chosen card doesn't depend on the color alone.
 *
 * The **label** is the name of the option for a screen reader, and the **description** and the content at the end are
 * its description. A card brings its own label, so don't wrap it in a `Field`: the `Field` goes around the group. Don't
 * put a link or a button inside a card, since a press on it would be a press on the option too.
 *
 * ### Styling
 *
 * `className`, `style` and the native attributes go to the card, and the `ref` to the native `<input>`. The card has
 * `data-checked`, `data-disabled`, `data-invalid` and `data-readonly`, and its elements `data-loica-radio`,
 * `data-loica-radiocard-text`, `data-loica-radiocard-label`, `data-loica-radiocard-description` and
 * `data-loica-radiocard-end`, to style them from your CSS.
 */
export default {
  title: 'Components/RadioCard',
  component: RadioCard,
  tags: ['autodocs'],
  decorators: [(Story) => <div className="w-[28rem] max-w-full">{Story()}</div>],
  parameters: {
    docs: {
      importNames: ['RadioCard', 'RadioGroup'],
      toc: {
        title: 'On this page',
        disable: false,
      },
    },
    layout: 'centered',
  },
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' },
    description: { control: 'text' },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    style: { control: false },
    value: { control: false },
  },
  args: {
    children: '$15',
    description: 'Arrives tomorrow',
    label: 'Express shipping',
    value: 'express',
  },
} satisfies Meta<typeof RadioCard>

type Story = StoryObj<typeof RadioCard>

/**
 * The default cards. The controls change the second one.
 */
export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: `<RadioGroup aria-label="Delivery" defaultValue="standard">
  <RadioCard description="Arrives in 3 to 5 days" label="Standard shipping" value="standard">
    $5
  </RadioCard>
  <RadioCard description="Arrives tomorrow" label="Express shipping" value="express">
    $15
  </RadioCard>
  <RadioCard description="From 9 to 18 h, at our store" label="Pickup" value="pickup">
    Free
  </RadioCard>
</RadioGroup>`,
      },
    },
  },
  render: (args) => (
    <RadioGroup aria-label="Delivery" defaultValue="standard">
      <RadioCard description="Arrives in 3 to 5 days" label="Standard shipping" value="standard">
        $5
      </RadioCard>
      <RadioCard {...args} />
      <RadioCard description="From 9 to 18 h, at our store" label="Pickup" value="pickup">
        Free
      </RadioCard>
    </RadioGroup>
  ),
}

/**
 * The **variant** of the `RadioGroup` sets how the chosen card looks: `solid` fills it with a tint of the color, `outline`
 * only colors its border, and `unstyled` drops the Loica styles so you can style it yourself.
 */
export const Variants: Story = {
  parameters: {
    docs: {
      source: {
        code: `<div className="flex flex-col gap-6">
  <RadioGroup aria-label="Solid" defaultValue="pro" variant="solid">
    <RadioCard description="Up to 3 projects" label="Free" value="free" />
    <RadioCard description="Unlimited projects" label="Pro" value="pro" />
  </RadioGroup>
  <RadioGroup aria-label="Outline" defaultValue="pro" variant="outline">
    <RadioCard description="Up to 3 projects" label="Free" value="free" />
    <RadioCard description="Unlimited projects" label="Pro" value="pro" />
  </RadioGroup>
  <RadioGroup aria-label="Unstyled" defaultValue="pro" variant="unstyled">
    <RadioCard description="Up to 3 projects" label="Free" value="free" />
    <RadioCard description="Unlimited projects" label="Pro" value="pro" />
  </RadioGroup>
</div>`,
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-6">
      <RadioGroup aria-label="Solid" defaultValue="pro" variant="solid">
        <RadioCard description="Up to 3 projects" label="Free" value="free" />
        <RadioCard description="Unlimited projects" label="Pro" value="pro" />
      </RadioGroup>
      <RadioGroup aria-label="Outline" defaultValue="pro" variant="outline">
        <RadioCard description="Up to 3 projects" label="Free" value="free" />
        <RadioCard description="Unlimited projects" label="Pro" value="pro" />
      </RadioGroup>
      <RadioGroup aria-label="Unstyled" defaultValue="pro" variant="unstyled">
        <RadioCard description="Up to 3 projects" label="Free" value="free" />
        <RadioCard description="Unlimited projects" label="Pro" value="pro" />
      </RadioGroup>
    </div>
  ),
}

/**
 * The **size** of the `RadioGroup` sets the text, the circle and the padding of its cards.
 */
export const Sizes: Story = {
  parameters: {
    docs: {
      source: {
        code: `<div className="flex flex-col gap-6">
  <RadioGroup aria-label="Small" defaultValue="pro" size="sm">
    <RadioCard description="Up to 3 projects" label="Free" value="free" />
    <RadioCard description="Unlimited projects" label="Pro" value="pro" />
  </RadioGroup>
  <RadioGroup aria-label="Medium" defaultValue="pro" size="md">
    <RadioCard description="Up to 3 projects" label="Free" value="free" />
    <RadioCard description="Unlimited projects" label="Pro" value="pro" />
  </RadioGroup>
  <RadioGroup aria-label="Large" defaultValue="pro" size="lg">
    <RadioCard description="Up to 3 projects" label="Free" value="free" />
    <RadioCard description="Unlimited projects" label="Pro" value="pro" />
  </RadioGroup>
</div>`,
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-6">
      <RadioGroup aria-label="Small" defaultValue="pro" size="sm">
        <RadioCard description="Up to 3 projects" label="Free" value="free" />
        <RadioCard description="Unlimited projects" label="Pro" value="pro" />
      </RadioGroup>
      <RadioGroup aria-label="Medium" defaultValue="pro" size="md">
        <RadioCard description="Up to 3 projects" label="Free" value="free" />
        <RadioCard description="Unlimited projects" label="Pro" value="pro" />
      </RadioGroup>
      <RadioGroup aria-label="Large" defaultValue="pro" size="lg">
        <RadioCard description="Up to 3 projects" label="Free" value="free" />
        <RadioCard description="Unlimited projects" label="Pro" value="pro" />
      </RadioGroup>
    </div>
  ),
}

/**
 * The **colorScheme** of the `RadioGroup` colors the border, the circle and the tint of the chosen card. `outline` has no tint.
 */
export const Colors: Story = {
  parameters: {
    docs: {
      source: {
        code: `<RadioGroup aria-label="primary" colorScheme="primary" defaultValue="chosen">
  <RadioCard description="The chosen card" label="primary" value="chosen" />
</RadioGroup>
<RadioGroup aria-label="success" colorScheme="success" defaultValue="chosen">
  <RadioCard description="The chosen card" label="success" value="chosen" />
</RadioGroup>`,
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-3">
      {colorSchemes.map((scheme) => (
        <RadioGroup
          aria-label={scheme}
          colorScheme={scheme as keyof typeof defaultTheme.colors}
          defaultValue="chosen"
          key={scheme}
        >
          <RadioCard description="The chosen card" label={scheme} value="chosen" />
        </RadioGroup>
      ))}
    </div>
  ),
}

/**
 * With **orientation="horizontal"** the cards share the row, and go to the next one when they have less than `12rem`.
 * Change the `flex` of the cards to use another width.
 */
export const Horizontal: Story = {
  parameters: {
    docs: {
      source: {
        code: `<RadioGroup aria-label="Plan" defaultValue="free" orientation="horizontal">
  <RadioCard description="Up to 3 projects" label="Free" value="free" />
  <RadioCard description="Unlimited projects" label="Pro" value="pro" />
</RadioGroup>`,
      },
    },
  },
  render: () => (
    <RadioGroup aria-label="Plan" defaultValue="free" orientation="horizontal">
      <RadioCard description="Up to 3 projects" label="Free" value="free" />
      <RadioCard description="Unlimited projects" label="Pro" value="pro" />
    </RadioGroup>
  ),
}

/**
 * In a right-to-left page the circle goes on the right and the content of the end on the left.
 */
export const RightToLeft: Story = {
  parameters: {
    docs: {
      source: {
        code: `<div dir="rtl">
  <RadioGroup aria-label="التوصيل" defaultValue="shipping">
    <RadioCard description="يصل خلال ٣ أيام" label="شحن" value="shipping">
      ١٠
    </RadioCard>
    <RadioCard description="من متجرنا" label="استلام" value="pickup">
      مجاني
    </RadioCard>
  </RadioGroup>
</div>`,
      },
    },
  },
  render: () => (
    <div dir="rtl">
      <RadioGroup aria-label="التوصيل" defaultValue="shipping">
        <RadioCard description="يصل خلال ٣ أيام" label="شحن" value="shipping">
          ١٠
        </RadioCard>
        <RadioCard description="من متجرنا" label="استلام" value="pickup">
          مجاني
        </RadioCard>
      </RadioGroup>
    </div>
  ),
}

/**
 * **disabled** on a card disables that option, and on the `RadioGroup` all of them.
 */
export const Disabled: Story = {
  parameters: {
    docs: {
      source: {
        code: `<RadioGroup aria-label="Delivery" defaultValue="standard">
  <RadioCard description="Arrives in 3 to 5 days" label="Standard shipping" value="standard">
    $5
  </RadioCard>
  <RadioCard description="Not available in your area" disabled label="Express shipping" value="express">
    $15
  </RadioCard>
</RadioGroup>`,
      },
    },
  },
  render: () => (
    <RadioGroup aria-label="Delivery" defaultValue="standard">
      <RadioCard description="Arrives in 3 to 5 days" label="Standard shipping" value="standard">
        $5
      </RadioCard>
      <RadioCard description="Not available in your area" disabled label="Express shipping" value="express">
        $15
      </RadioCard>
    </RadioGroup>
  ),
}

/**
 * With **aria-invalid** on the `RadioGroup` the cards take the error color. Inside a `Field` it comes from the field.
 */
export const Invalid: Story = {
  parameters: {
    docs: {
      source: {
        code: `<RadioGroup aria-invalid aria-label="Plan">
  <RadioCard description="Up to 3 projects" label="Free" value="free" />
  <RadioCard description="Unlimited projects" label="Pro" value="pro" />
</RadioGroup>`,
      },
    },
  },
  render: () => (
    <RadioGroup aria-invalid aria-label="Plan">
      <RadioCard description="Up to 3 projects" label="Free" value="free" />
      <RadioCard description="Unlimited projects" label="Pro" value="pro" />
    </RadioGroup>
  ),
}

function RequiredExample(): React.ReactNode {
  const [delivery, setDelivery] = useState('')

  return (
    <Field
      errorText="Choose how you want to get it"
      helperText="You can change it before we ship it"
      invalid={delivery === ''}
      label="Delivery"
      required
    >
      <RadioGroup onValueChange={setDelivery} value={delivery}>
        <RadioCard description="Arrives in 3 to 5 days" label="Shipping" value="shipping">
          $5
        </RadioCard>
        <RadioCard description="From 9 to 18 h, at our store" label="Pickup" value="pickup">
          Free
        </RadioCard>
      </RadioGroup>
    </Field>
  )
}

/**
 * Wrap the group in a `Field` to name it and to add a helper and an error text. The `Field` does not validate: tie
 * **invalid** to your state, and the error clears when the user chooses.
 */
export const WithField: Story = {
  parameters: {
    docs: {
      source: {
        code: `function Example() {
  const [delivery, setDelivery] = useState('')

  return (
    <Field
      errorText="Choose how you want to get it"
      helperText="You can change it before we ship it"
      invalid={delivery === ''}
      label="Delivery"
      required
    >
      <RadioGroup onValueChange={setDelivery} value={delivery}>
        <RadioCard description="Arrives in 3 to 5 days" label="Shipping" value="shipping">
          $5
        </RadioCard>
        <RadioCard description="From 9 to 18 h, at our store" label="Pickup" value="pickup">
          Free
        </RadioCard>
      </RadioGroup>
    </Field>
  )
}`,
      },
    },
  },
  render: () => (
    <RequiredExample />
  ),
}

/**
 * An example of RadioCard with custom classes from Tailwind. Set **variant="unstyled"** on the `RadioGroup` so Loica
 * styles don't override them. The state of the card is in its `data-*` attributes, which Tailwind reads with `data-checked:`.
 */
export const Tailwind: Story = {
  parameters: {
    docs: {
      source: {
        code: `<RadioGroup aria-label="Plan" className="flex flex-col gap-3" defaultValue="pro" variant="unstyled">
  <RadioCard
    className="flex gap-3 rounded-lg border border-border bg-surface p-4 text-sm text-foreground hover:border-border-hover data-checked:border-primary-solid data-checked:ring-1 data-checked:ring-primary-solid [&_[data-loica-radiocard-label]]:font-semibold"
    description="Up to 3 projects"
    label="Free"
    value="free"
  >
    $0
  </RadioCard>
  <RadioCard
    className="flex gap-3 rounded-lg border border-border bg-surface p-4 text-sm text-foreground hover:border-border-hover data-checked:border-primary-solid data-checked:ring-1 data-checked:ring-primary-solid [&_[data-loica-radiocard-label]]:font-semibold"
    description="Unlimited projects"
    label="Pro"
    value="pro"
  >
    $12
  </RadioCard>
</RadioGroup>`,
      },
    },
  },
  render: () => (
    <RadioGroup aria-label="Plan" className="flex flex-col gap-3" defaultValue="pro" variant="unstyled">
      <RadioCard
        className="flex gap-3 rounded-lg border border-border bg-surface p-4 text-sm text-foreground hover:border-border-hover data-checked:border-primary-solid data-checked:ring-1 data-checked:ring-primary-solid [&_[data-loica-radiocard-label]]:font-semibold"
        description="Up to 3 projects"
        label="Free"
        value="free"
      >
        $0
      </RadioCard>
      <RadioCard
        className="flex gap-3 rounded-lg border border-border bg-surface p-4 text-sm text-foreground hover:border-border-hover data-checked:border-primary-solid data-checked:ring-1 data-checked:ring-primary-solid [&_[data-loica-radiocard-label]]:font-semibold"
        description="Unlimited projects"
        label="Pro"
        value="pro"
      >
        $12
      </RadioCard>
    </RadioGroup>
  ),
}

function BootstrapExample(): React.ReactNode {
  const [plan, setPlan] = useState('pro')
  const cardClass = (value: string): string =>
    `card flex-row p-3 ${plan === value ? 'border-primary' : ''}`

  return (
    <RadioGroup
      aria-label="Plan"
      className="d-grid gap-2"
      onValueChange={setPlan}
      value={plan}
      variant="unstyled"
    >
      <RadioCard
        className={cardClass('free')}
        description="Up to 3 projects"
        label={<strong>Free</strong>}
        value="free"
      >
        $0
      </RadioCard>
      <RadioCard
        className={cardClass('pro')}
        description="Unlimited projects"
        label={<strong>Pro</strong>}
        value="pro"
      >
        $12
      </RadioCard>
    </RadioGroup>
  )
}

/**
 * An example of RadioCard with custom classes from Bootstrap: each option is a `card`, and the value of the group picks
 * the `border-primary` of the chosen one.
 */
export const Bootstrap: Story = {
  parameters: {
    docs: {
      source: {
        code: `function Example() {
  const [plan, setPlan] = useState('pro')
  const cardClass = (value: string): string =>
    \`card flex-row p-3 \${plan === value ? 'border-primary' : ''}\`

  return (
    <RadioGroup
      aria-label="Plan"
      className="d-grid gap-2"
      onValueChange={setPlan}
      value={plan}
      variant="unstyled"
    >
      <RadioCard
        className={cardClass('free')}
        description="Up to 3 projects"
        label={<strong>Free</strong>}
        value="free"
      >
        $0
      </RadioCard>
      <RadioCard
        className={cardClass('pro')}
        description="Unlimited projects"
        label={<strong>Pro</strong>}
        value="pro"
      >
        $12
      </RadioCard>
    </RadioGroup>
  )
}`,
      },
    },
  },
  render: () => (
    <BootstrapExample />
  ),
}
