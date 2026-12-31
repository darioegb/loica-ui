# Loica UI React

A lightweight design system for React. Components ship their own scoped styles and are themed entirely through CSS variables, so they adapt to your brand and switch between light and dark without runtime color math.

- **Themeable**: every design token is a CSS variable. The stylesheet declares the defaults and `<ThemeProvider>` changes the ones your theme overrides.
- **Light & dark**: built in, set with `defaultColorMode` and switched with `setColorMode`.
- **Framework-agnostic**: use the components as they are, or set `variant="unstyled"` and style them with Tailwind or Bootstrap.
- **Typed**: written in TypeScript, with React 19 as the minimum.

## Installation

```sh
npm install @loica-ui/react
# or
pnpm add @loica-ui/react
# or
yarn add @loica-ui/react
```

It includes every component, the theme (`ThemeProvider`, `useTheme`, tokens and types), the hooks and the utilities. `react` and `react-dom` (>= 18) are peer dependencies.

## Usage

Import the stylesheet once and wrap your app in `<ThemeProvider>`:

```tsx
import '@loica-ui/react/styles.css'
import { Button, ThemeProvider } from '@loica-ui/react'

export function App() {
  return (
    <ThemeProvider defaultColorMode="light">
      <Button colorScheme="primary" label="Click me" />
    </ThemeProvider>
  )
}
```

`styles.css` is the way to start. To load only the CSS of some components, as an optimization, import `tokens.css` once and then the stylesheet of each component (each one brings the CSS of the components it renders). In development, a component that renders without its stylesheet logs a warning in the console that names the one to import:

```tsx
import '@loica-ui/react/tokens.css'
import '@loica-ui/react/css/button.css'
import '@loica-ui/react/css/input.css'
```

## Components

- [Accordion](https://darioegb.github.io/loica-ui/?path=/docs/components-accordion--docs)
- [Alert](https://darioegb.github.io/loica-ui/?path=/docs/components-alert--docs)
- [Autocomplete](https://darioegb.github.io/loica-ui/?path=/docs/components-autocomplete--docs)
- [Avatar](https://darioegb.github.io/loica-ui/?path=/docs/components-avatar--docs)
- [Badge](https://darioegb.github.io/loica-ui/?path=/docs/components-badge--docs)
- [Breadcrumb](https://darioegb.github.io/loica-ui/?path=/docs/components-breadcrumb--docs)
- [Button](https://darioegb.github.io/loica-ui/?path=/docs/components-button--docs)
- [Card](https://darioegb.github.io/loica-ui/?path=/docs/components-card--docs)
- [Carousel](https://darioegb.github.io/loica-ui/?path=/docs/components-carousel--docs)
- [Checkbox](https://darioegb.github.io/loica-ui/?path=/docs/components-checkbox--docs)
- [Chip](https://darioegb.github.io/loica-ui/?path=/docs/components-chip--docs)
- [Code](https://darioegb.github.io/loica-ui/?path=/docs/components-code--docs)
- [Collapse](https://darioegb.github.io/loica-ui/?path=/docs/components-collapse--docs)
- [ColorPicker](https://darioegb.github.io/loica-ui/?path=/docs/components-colorpicker--docs)
- [CommandPalette](https://darioegb.github.io/loica-ui/?path=/docs/components-commandpalette--docs)
- [Confirm](https://darioegb.github.io/loica-ui/?path=/docs/components-modal--docs)
- [Container](https://darioegb.github.io/loica-ui/?path=/docs/components-container--docs)
- [DataGrid](https://darioegb.github.io/loica-ui/?path=/docs/components-datagrid--docs)
- [DatePicker](https://darioegb.github.io/loica-ui/?path=/docs/components-datepicker--docs)
- [DescriptionList](https://darioegb.github.io/loica-ui/?path=/docs/components-descriptionlist--docs)
- [Divider](https://darioegb.github.io/loica-ui/?path=/docs/components-divider--docs)
- [Drawer](https://darioegb.github.io/loica-ui/?path=/docs/components-drawer--docs)
- [Dropdown](https://darioegb.github.io/loica-ui/?path=/docs/components-dropdown--docs)
- [EmptyState](https://darioegb.github.io/loica-ui/?path=/docs/components-emptystate--docs)
- [Field](https://darioegb.github.io/loica-ui/?path=/docs/components-field--docs)
- [FileUpload](https://darioegb.github.io/loica-ui/?path=/docs/components-fileupload--docs)
- [Heading](https://darioegb.github.io/loica-ui/?path=/docs/components-heading--docs)
- [Icon](https://darioegb.github.io/loica-ui/?path=/docs/components-icon--docs)
- [Input](https://darioegb.github.io/loica-ui/?path=/docs/components-input--docs)
- [Kbd](https://darioegb.github.io/loica-ui/?path=/docs/components-kbd--docs)
- [Link](https://darioegb.github.io/loica-ui/?path=/docs/components-link--docs)
- [List](https://darioegb.github.io/loica-ui/?path=/docs/components-list--docs)
- [Loader](https://darioegb.github.io/loica-ui/?path=/docs/components-loader--docs)
- [Modal](https://darioegb.github.io/loica-ui/?path=/docs/components-modal--docs)
- [Navbar](https://darioegb.github.io/loica-ui/?path=/docs/components-navbar--docs)
- [NumberInput](https://darioegb.github.io/loica-ui/?path=/docs/components-numberinput--docs)
- [PageHeader](https://darioegb.github.io/loica-ui/?path=/docs/components-pageheader--docs)
- [Paginator](https://darioegb.github.io/loica-ui/?path=/docs/components-paginator--docs)
- [PinInput](https://darioegb.github.io/loica-ui/?path=/docs/components-pininput--docs)
- [Popover](https://darioegb.github.io/loica-ui/?path=/docs/components-popover--docs)
- [ProgressBar](https://darioegb.github.io/loica-ui/?path=/docs/components-progressbar--docs)
- [Radio](https://darioegb.github.io/loica-ui/?path=/docs/components-radio--docs)
- [RadioCard](https://darioegb.github.io/loica-ui/?path=/docs/components-radiocard--docs)
- [Rating](https://darioegb.github.io/loica-ui/?path=/docs/components-rating--docs)
- [RichTextContent](https://darioegb.github.io/loica-ui/?path=/docs/components-richtextcontent--docs)
- [RichTextEditor](https://darioegb.github.io/loica-ui/?path=/docs/components-richtexteditor--docs)
- [SegmentedControl](https://darioegb.github.io/loica-ui/?path=/docs/components-segmentedcontrol--docs)
- [Select](https://darioegb.github.io/loica-ui/?path=/docs/components-select--docs)
- [Sidebar](https://darioegb.github.io/loica-ui/?path=/docs/components-sidebar--docs)
- [Skeleton](https://darioegb.github.io/loica-ui/?path=/docs/components-skeleton--docs)
- [Slider](https://darioegb.github.io/loica-ui/?path=/docs/components-slider--docs)
- [Splitter](https://darioegb.github.io/loica-ui/?path=/docs/components-splitter--docs)
- [Stack](https://darioegb.github.io/loica-ui/?path=/docs/components-stack--docs)
- [Stat](https://darioegb.github.io/loica-ui/?path=/docs/components-stat--docs)
- [Stepper](https://darioegb.github.io/loica-ui/?path=/docs/components-stepper--docs)
- [Table](https://darioegb.github.io/loica-ui/?path=/docs/components-table--docs)
- [Tabs](https://darioegb.github.io/loica-ui/?path=/docs/components-tabs--docs)
- [Text](https://darioegb.github.io/loica-ui/?path=/docs/components-text--docs)
- [Textarea](https://darioegb.github.io/loica-ui/?path=/docs/components-textarea--docs)
- [Timeline](https://darioegb.github.io/loica-ui/?path=/docs/components-timeline--docs)
- [TimePicker](https://darioegb.github.io/loica-ui/?path=/docs/components-timepicker--docs)
- [Toast](https://darioegb.github.io/loica-ui/?path=/docs/components-toast--docs)
- [Toggle](https://darioegb.github.io/loica-ui/?path=/docs/components-toggle--docs)
- [Tooltip](https://darioegb.github.io/loica-ui/?path=/docs/components-tooltip--docs)
- [Tour](https://darioegb.github.io/loica-ui/?path=/docs/components-tour--docs)
- [Tree](https://darioegb.github.io/loica-ui/?path=/docs/components-tree--docs)

The [documentation site](https://darioegb.github.io/loica-ui/) has the examples of each one with their code (each one opens in StackBlitz) and its API reference, plus the color palette, design tokens and framework integration guides.

## Links

- [Documentation](https://darioegb.github.io/loica-ui/)
- [GitHub repository](https://github.com/darioegb/loica-ui)
- [Changelog](https://github.com/darioegb/loica-ui/blob/main/packages/react/CHANGELOG.md)
- [Report an issue](https://github.com/darioegb/loica-ui/issues)

## License

[MIT](https://github.com/darioegb/loica-ui/blob/main/LICENSE)
