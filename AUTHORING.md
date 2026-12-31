# Authoring components

How components in `@loica-ui/react` are built. Read it before adding one, and use the checklist at the end before opening the pull request.

## Creating a component

```sh
pnpm new:component Badge presentation             # a single component
pnpm new:component Accordion navigation --compound   # a root with a context and parts
```

The first argument is the PascalCase name and the second the category: `form`, `interaction`, `layout`, `presentation`, `navigation`, `overlay` or `utility`. The command scaffolds the folder from [scripts/component-templates](scripts/component-templates) and registers the component, in alphabetical order, in `src/index.ts`, in the public API test (`src/tests/index.spec.ts`) and in the component table of the root README. It prints what is left to do by hand.

The scaffold is a working, tested component with placeholder styles. Replace the placeholders, don't build around them.

```text
packages/react/src/components/<category>/<name>/
  <name>.tsx            the component
  <name>.module.css     its styles
  index.ts              the public exports of the component
  stories/<name>.stories.tsx
  tests/<name>.spec.tsx
```

The folder is the lowercase name (`datepicker`), which is also what Storybook uses in the docs URL. Extra files take the same prefix (`datepicker-input.tsx`).

## API conventions

The library aims to stay small: a prop, a part or an export earns its place by what it lets the user do, not by symmetry with other components. `Button` and `Loader` follow every rule below. Components written before these rules still export parts for every element and `Pick` their attributes; they move over in batches, so don't copy them as a model for those two points.

- **Props** are `<Name>OwnProps` (what the component adds, each with its JSDoc) and `<Name>Props`, which adds every native attribute of the root element: `ComponentPropsWithRef<'button'>`, with an `Omit` only for an attribute the component replaces (the `children` of the `Loader`). The rest goes to the root with `...rest`, so `form`, `name`, `aria-*`, `data-*` and any handler just work.
- **`ref` is a prop**, passed to the root DOM element: destructure it next to the other props, and write the component as a function, with no `forwardRef` and no `displayName`. A form control passes it to its native control instead (see [Form controls](#form-controls)), and a root that only shares state with its parts (`Select`, `Dropdown`, `Modal`, `Popover`) renders no element and takes no `ref`. When such a root can draw a part by itself from data (the `SelectTrigger` of `Select` with `options`), its `className` and `style` go to that part, and have no effect when the user writes the part.
- **`className` and `style`** always work, and both go to the outermost element the component renders. For a control that is a single native element (`Input` and `Textarea` without addons or counter) that element is the `<input>` or `<textarea>`; as soon as the component wraps it (an input group, the counter of the `Textarea`, the root of a picker) they go to the wrapper, and the native control carries `data-loica-<component>-field`, to style it from the wrapper. `style` is applied last, so it can override the component's CSS variables.
- **`size`** (`sm | md | lg`), **`shape`** and **`colorScheme`** reuse the shared types from the theme. A `colorScheme` is any key of the theme palette, including custom ones added with module augmentation.
- **`variant`**: whenever it makes sense, give the component more than one look. `solid` and `outline` are the minimum for anything with an active state or a fill (`Checkbox`, `Radio`, `Toggle`, `Button`), the text fields share `outline`, `filled` and `underline`, and every component with variants also has `unstyled`. A component without variants (a plain container like `Field`) should say why in its story. A group that shares options with its parts passes the variant down, and a part can set its own.
- **Story order** is the same in every component, for the stories they have: `Default`, `Variants`, `Sizes`, `Colors`, then the ones specific to the component, then the states (`Disabled`, `Invalid`), `WithField`, then `Compound` (the component built from its parts, for every component that has more than one) and last `Tailwind` and `Bootstrap`. Storybook lists them in the order they are exported. Every component has the last two, built with `variant="unstyled"` and the classes of the framework, with the code in `parameters.docs.source`; use the Loica utilities of the Tailwind theme of the docs (`bg-surface`, `text-foreground`, `border-border`, `bg-primary-solid`) so they follow the color mode, and avoid `text-muted`, which Bootstrap also defines and wins. A component made of parts shows the whole composition.
- **API reference.** The tables at the end of each docs page are generated from the types and the JSDoc, one per component and per part (`pnpm --filter @loica-ui/docs check:api` fails when something is missing). Describe every own prop with a `/** ... */` in its `*OwnProps` interface (one or two sentences, and `@default` when it has a default) and every exported part with a sentence above its declaration. Native attributes forwarded with a `Pick` need no description. The story keeps neither a table of the props nor of the subcomponents, and its `argTypes` only hold what the Controls panel of the Canvas needs (`control` and `options`). The description of the story is the intro of the page: what comes before its first `###` heading. Its first sentence says what the component is, in a few plain words ("A field to type a date or pick it from a calendar."), because it is also the summary of the card of the component on the [Components](apps/docs/stories/components.mdx) page. Each `###` section (a hook, the parts, the keyboard) goes to the end of the API reference, so the page starts with the import and the examples. A component that is a use of another one, as `useConfirm` is of `Modal`, has no page of its own: its stories go in the stories of the other one, whose `parameters.docs.apiFolders` lists the folder of its API (`['confirm']`) so its tables follow the other ones, and its `importNames` the names to import.
- **Stories pass axe in light and dark mode.** `pnpm --filter @loica-ui/docs check:a11y` runs every story through axe like the accessibility panel of Storybook, CI fails on a violation, and on any error the story prints to the console (a React warning such as an invalid DOM nesting, an unknown prop, a failed request) or a story that throws while rendering, so this is also the smoke test of every story (a story that fails on purpose, such as the broken image of `Avatar` `Fallbacks`, is listed in `EXPECTED_ERRORS` of `check-a11y.mjs`); pass words of the story id to check a few (`check:a11y carousel toast`), and `--url http://localhost:6006` to read the running `pnpm dev` instead of the static build. An overlay the story doesn't open is not checked, so open it and look at the panel. Axe can't measure a color it can't see, so keep the examples measurable: an icon is an SVG (`aria-hidden`), not a text glyph such as `▸`, `→` or `★`; text sits on a solid color, not a gradient or an image; and a Bootstrap class that falls short in dark mode, such as `btn-outline-secondary` (3.28:1 to 3.77:1), is fine on an icon button (non-text needs 3:1) but not on text, so use `btn-secondary` or `text-body`. Inside a component, a scroll container or an item with an opaque background lets axe measure what is scrolled out of view: the TimePicker columns inherit the panel's background, and the Table box that scrolls (`data-scrollable`) has `--table-background`. A form control the story draws with a background image (the `is-invalid` icon of Bootstrap) can't be measured, so the story removes it and gives the input a value. A busy `Table` has a translucent veil over its text on purpose, so `.storybook/preview.tsx` and `check-a11y.mjs` leave it out; do the same for any other content that is covered by design.
- **An error in a `WithField` story is driven by state.** A `Field` does not validate: `errorText` alone keeps it invalid for good (`invalid` defaults to `Boolean(errorText)`), so a story that shows an error on a required control ties `invalid` to the value of the control, which the story holds in state, and the error clears when the user fixes it (`invalid={bio.length < 10}`), with the real code in `parameters.docs.source.code`. Don't set `aria-invalid` on the control inside the `Field`: the `Field` ORs its own `invalid` with the control's, so the control would stay invalid whatever the `Field` says (the `Invalid` story, with no `Field`, is the place for a fixed `aria-invalid`). `src/components/form/field/tests/field-invalid.spec.tsx` checks that every form control follows the `invalid` of its `Field`, so add a new control to it.
- **The CSS of a component is checked in development.** Every `*.module.css` is wrapped by the build (`cssModule` of `src/overlay/css-check.ts`): the first time a component reads a class it checks that its sheet is loaded, through the `--loica-css-<unit>` property that every sheet sets on `:root` (`cssMarker` of `scripts/component-css.ts`), and warns once if it is not. Nothing to do in a component, but a CSS module has to live in the folder of its component (or in a `shared` folder) so the unit name matches the sheet, and the check leaves the production build, so don't read the classes of a module for anything else than a class name.
- **A `<style>` in a story is scoped to a class of its own.** The docs page renders every story of the component together, and a `<style>` is global and has no layer, so it beats the CSS of Loica in every other example of the page (a `[data-loica-pininput-cell]` rule of the Bootstrap story took the border off all the boxes above it). Prefix its selectors with a class of the story, as `.bs-pagination`, `.bs-tree` and `.bs-pin` do, and put that class on the component.
- **`Default` and `Variants` are the visual tests.** CI renders both of every component, in light and dark mode, in the base and in the pull request, and fails if the picture changed (see [Visual changes](CONTRIBUTING.md#visual-changes)), so a component with those two stories is covered with nothing else to write. Keep them deterministic: no `Math.random`, no content that depends on the time (the date is fixed to 15 June 2026), no animation that doesn't stop.
- **The `Variants` story** shows every variant of the component once, `unstyled` included, and nothing else (no sizes or states mixed in). Its `unstyled` example is bare, with no classes or styling; Tailwind and Bootstrap stories are where it is styled. `unstyled` is not a story of its own; a separate story is only for showing it next to Tailwind or Bootstrap.
- **The `Colors` story** shows every color of the theme in one variant, the first and default one, and nothing else (no variants, sizes or states mixed in), so the colors are what the reader compares. Say in the description how the color is used by the other variants.
- **"Show code" shows what a user writes.** A story that renders through a local helper (state, handlers, repeated markup) sets `parameters.docs.source.code` with the real code, never `<ControlledExample />`; a matrix story (`Variants`, `Sizes`, `Colors`) writes 2-3 cases out. `pnpm lint` compiles every snippet against the public API (`scripts/check-story-snippets.mjs`), so a renamed prop breaks it. A snippet may use sample data and icons the reader brings, listed in the `PLACEHOLDERS` and `DATA` of that script.
- **Every text can be changed.** A string the component shows or announces (an `aria-label` such as "Close" or "Next page", the text of a button, a status, a unit) must come from a prop with a default, never be hard-coded, so it can be translated. The lib stays agnostic of any i18n library: texts are plain strings or functions that you fill from whatever you use (react-intl, i18next, next-intl...). A component with library texts reads them from the `LocaleProvider`, and takes no `labels` prop: a one-off change is a nested `LocaleProvider` or the `label` or `aria-label` of the part that shows the text. The `<Name>Labels` interface (every key required, exported from the `index.ts`) types its entry in `MessageMap`; texts that carry data are functions, such as `page: (page, current) => string`. Keep the defaults in a `DEFAULT_LABELS` const, or in a `createDefaultLabels(locale)` function when a default writes a number or a date, and formats with `Intl`. The component that has a `locale` prop (BCP 47) gets the locale from `useResolvedLocale(locale)`: the prop, then the `locale` of the `LocaleProvider`, then `en`, as `Paginator`, `FileUpload` and `NumberInput` do; one that has none calls `useResolvedLocale()`. A count in a text goes through `createCountFormatter(locale)` of `src/overlay/format-count`, which writes the digits and the thousands separator of the locale (`Rating`, `Textarea`, `Select`, `AvatarGroup`, `Carousel` and `PinInput` do). Parts read the texts of the root through its context. No component takes a `labels` prop, so don't add one. A leaf part with a single text takes a `label` prop (`SidebarToggle`, `OverlayClose`, `Loader`). Never add a loose `<thing>Label` prop. `labels` is only for the texts the lib adds by itself, the ones with a default; a text the user always writes is content and stays a normal prop, like `label`, `placeholder`, `Button.loadingText`, `ProgressBar.valueText` or `SelectContent.searchPlaceholder`. Read them with `useLabels('<key>', DEFAULT_LABELS)` from `src/locale/locale-provider`, which puts the texts of the `LocaleProvider` over the default, and the key goes in `MessageMap` (`src/locale/messages.ts`), in the list of keys of the [Internationalization](apps/docs/stories/internationalization.mdx) guide and in **every language of `src/locales/`** (`de`, `es`, `fr`, `it`, `pt`), in the same pull request: `LocaleMessages` and `src/locales/tests/locales.spec.tsx` fail while one is missing. A language writes a number with its own `createCountFormatter` and a plural with its own `Intl.PluralRules`, and a text that already follows the `locale` (`fileUpload.fileSize`) is left out of `LocaleMessages`. A new language is a new file in `src/locales/`, with its row in that guide; the build finds it by itself. **One text, one key:** a component that renders another one with a text of its own (the `Loader` inside a loading `Button` or `Table`) lets that component name it, instead of adding a key with the same words.
- **A link goes through the `LinkProvider`.** A part that renders an `<a>` (`Link`, `NavbarItem`, `SidebarItem`, `NavbarBrand`, `BreadcrumbLink`, a `Button` with `href`) takes the element from `useAnchorElement()` of `src/link/use-anchor-element`, so an app can give it the link of its router, and passes it `href`, `rel`, `target`, `onClick` and the `ref`. The hook returns a plain `<a>`, never the link of the provider, for a link that is disabled or that leaves the app (a URL with a scheme or `//`, or a `target` other than `_self`), so a router never gets it. A disabled link has no `href` and has `aria-disabled`.
- **Reuse the components of the lib.** If a component needs something that another one already provides (a progress bar, a collapsing box, a close button, an icon), compose that component instead of writing its own markup and CSS, and let the user reach its parts through yours (`FileUploadProgress` renders a `ProgressBar` and takes `ProgressBarIndicator` as `children`). Check `src/components` and `src/overlay` first.
- **A text field is at least 16px on a touch screen.** Safari on iOS zooms the page in when a field with text under 16px takes the focus, and does not zoom back out. A control you type in (`input`, `textarea`, a `contenteditable`) keeps its `sm` and `md` sizes with a mouse and takes `var(--loica-font-size-base)` under `@media (pointer: coarse)`, as `Input`, `Textarea`, `NumberInput`, `PinInput`, `RichTextEditor` and the search box of the `Select` do. Don't leave the size to inherit from the page, which is often 14px.
- **`variant="unstyled"`** drops every Loica class and keeps only the user's `className`, so the component can be styled with Tailwind or Bootstrap. `className` also works in every other variant and wins over the Loica classes, because all the CSS of the package is in the cascade layer `loica` (`dist/styles.css` wraps it at build time, so don't write `@layer` in a `*.module.css`) and CSS with no layer beats CSS in a layer. The price is that a reset with no layer (Bootstrap's reboot, the preflight of Tailwind v3) beats Loica too, so the docs import them into a layer before `loica`; keep the guide [Customizing styles](apps/docs/stories/customizing-styles.mdx) in line with any change to this rule.
- **The simple case closes on itself.** Every component can be written without children for its most common use, so the tag closes on itself. There are three models, and a component follows the one that fits it:
  - *Simple*: one component whose content comes from props. A control (`Input`, `Checkbox`, `Slider`, `Rating`) is self-closing by nature. When the content is a short text, take it as a prop too (`label` on `Button`, `Badge` and `Chip`), and let `children` win when both are set: `<Button label="Save" />` and `<Button>Save</Button>` are the same.
  - *Hybrid*: a component with parts that builds them from its props when it gets none: `title` and `description` on `Alert` and `Card`, `options` on `Select`, and `DatePicker`, `TimePicker`, `Paginator`, `ProgressBar` and `FileUpload` with no children. Given parts, it keeps them and only fills what is missing, and `children` that are not parts go after the content the props built.
  - *Compound*: a component whose structure the user always writes (`Tabs`, `Accordion`, `Modal`, `Dropdown`, `Carousel`, `Tree`). It takes children, with no self-closing form.

  A new prop for the simple case earns its place like any other: add it when the simple case is common and its markup is always the same.
- **Parts only where the user composes.** A component exports parts when the user writes the structure: items of a list, panels, the header, body and footer of a dialog, or a piece placed elsewhere in the layout (`ModalTrigger`, `SidebarToggle`). See [Compound components](#compound-components). An element the component draws by itself (the icon of a `Button`, the dots of a `Loader`, a chevron) is not a part: what the user brings goes in a prop (`iconLeft`), and the element carries `data-loica-<component>-<element>` so it can be styled from CSS. There is no `classNames` prop. A root with parts, given no `children`, renders a default composition **built from those same parts**, and given `children` renders them instead, so reordering, omitting or replacing a part is plain React. `className` and `style` of the root go to its outermost element. A part reads what it shares (`variant`, `size`, `colorScheme`, the state, the labels) from the root's context, throws outside the root, and with `variant="unstyled"` drops its Loica classes, keeping only its own `className`. It exposes its state as `data-*` attributes (`data-open`, `data-invalid`, `data-disabled`, `data-checked`...) and carries `data-loica-<component>-<part>` (`data-loica-input-reveal`) so it can be targeted from CSS. Join classes with `joinClasses` from `src/overlay/class-names`. The root and the parts tell the user's parts apart with `hasPart` (`src/overlay/has-part.ts`), which only looks at the direct children. The content of the dialogs (`ModalContent`, `DrawerContent`, `PopoverContent`) shares one attribute, `data-loica-dialog`, next to its own.
- **Structure of an unstyled component.** Dropping the classes must not drop what makes it work (a flex row for the chevron, the layer that centers a modal, the reset of a `<button>` or a `<dialog>`). Give those a rule with zero specificity on a data attribute, like `:global(:where([data-loica-select-trigger]))` in the CSS module, so it applies to every variant and any class of the user wins over it. Expose the state to style as `data-*` or `aria-*` attributes (`data-open`, `data-active`, `aria-selected`) and list them in the story.
- **Parts are part of the API.** Which model a component follows (simple, hybrid or compound) is decided once, when it is added: if the user ever writes its structure, give it parts from the start (a hybrid), because taking parts away or adding them later breaks everyone who composed it. A component that exports parts keeps them: a change that removes or renames one is breaking, so it needs a changeset, an entry in [Upgrading](apps/docs/stories/upgrading.mdx) and an update of the public API test (`src/tests/index.spec.ts`). `Alert` (a hybrid, with `AlertIcon`, `AlertContent`, `AlertAction` and `AlertDismiss`) is the case that went back and forth; `Chip` and `Avatar` are simple on purpose.
- **A wrapper and the element that carries the ARIA role are two parts.** When the visible row is not the element a screen reader needs (`TreeItemRow` inside the `treeitem`), give each its own part and `data-loica-*` attribute, and put `className` and `ref` on the outer one.
- **Native controls inside a part get a reset in `:where`** (`border`, `background`, `font`, `padding`, `appearance`), next to the structure rules, so an `unstyled` part is not left with the browser look.
- **A part with one text** (`FormatHint` of the `TimePicker`) takes it from `children` or from the `LocaleProvider`, never hard-coded; if it is a hint, it has an `id` so the control can point to it with `aria-describedby`.
- **`Field` and group controls.** `Field` points its `<label for>` at the control and gives it `aria-labelledby`. A group control (`RadioGroup`, `PinInput`, `Rating`) is a `fieldset` or a `role="group"`, so the label names the group but a click on it doesn't move the focus into it.
- **Badge and Chip.** They look alike and share their sizes, shapes and variants in `components/presentation/shared` (`tag.module.css`, `tagColorVars`). A `Badge` is a static status or count and never has anything interactive inside, so it doesn't get `icon` or `onRemove`. A value the user can handle or remove is a `Chip`.
- **Ids** come from React's `useId` (React 19 is the minimum), never from a module counter.
- **One name for each thing.** A component reports its value with `onValueChange(value)`, and the component that tracks an index or a page names what changed (`onIndexChange`, `onPageChange`, `onExpandedChange`, `onOpenChange`). Only a component that is a single native `<input>` or `<textarea>` (`Input`, `Textarea`, `Checkbox`, `Toggle`, `Radio`) takes the `onChange` of the element, with its event. A boolean prop is a plain adjective (`disabled`, `loop`, `multiple`, `busy`, `range`, `lazy`), never `isX`: the `is` prefix is only for the local variables of a component.
- **Server rendering:** don't touch `window` or `document` while rendering. Use effects. What the server renders is what the browser renders first, so nothing that is known only after mount (the registry of options, a media query, the width of the screen) may decide what the HTML says: take it from the props when you can (the label of the chosen `Select` option comes from `options`), and leave an attribute out when you can't (`SidebarToggle` has no `aria-expanded` until `useMounted`). `src/tests/server.spec.tsx` renders every component with `renderToString` in a Node environment, with no `window` or `document`, so a crash fails the build; it only sees crashes, so test what the HTML says with `renderToString` too, and with `hydrateRoot` that it hydrates with no error (see `select-server.spec.tsx`). See [Server and client components](#server-and-client-components) for the `'use client'` rule.
- **`@since` for what ships after 1.0.** Everything in 1.0 carries no tag. A component, a part or a prop added in a later minor gets `@since <major>.<minor>` in its JSDoc, with the version of its changeset (`@since 1.2`), and the API reference shows it as a "Since 1.2" badge. A new prop of a component that already exists carries it on the prop, not on the component; a new component or part carries it on itself and its props need none. Don't tag a change to something that already exists (a new accepted value, a new default), the changelog covers that. `pnpm lint` enforces it against `apps/docs/scripts/api-1.0.json`, the names of the components and props of 1.0.3: what is not there needs the tag, what is there can't have one, and a tag that is not `major.minor` is rejected. When a major is released, write the file again from that release: run `generate-api.mjs` and then `write-api-baseline.mjs` in `apps/docs/scripts`, and drop the tags.

## Theming

Components never compute colors in JavaScript. A `colorScheme` (a `ColorScheme`, never a shade) is mapped with `schemeVar` to local CSS variables that point to the colors the theme derives for the scheme:

```tsx
'--badge-solid': schemeVar(colorScheme, 'solid'),
'--badge-contrast': schemeVar(colorScheme, 'solid-contrast'),
```

The stylesheet uses those variables and the `--loica-*` scales (`--loica-space-*`, `--loica-radius-*`, `--loica-font-size-*`), never raw values. The schemes expose the colors of `SchemeToken`: `solid`, `solid-contrast`, `solid-hover`, `solid-active`, `text`, `text-hover`, `text-active`, `tint`, `tint-strong` and `tint-text`, already adjusted for contrast in light and dark mode, so a component works in both without extra rules. The shades of a scheme are only the input of the theme and are not variables. The theme has only the values some component reads: a scale is not a full design system, since the apps bring their own. `src/tests/unread-tokens.spec.ts` fails when a token of the default theme is read by no component (`scripts/unread-tokens.ts` looks for it in `src`), so add a value to a scale when a component needs it. A token is public API (see [Public API](apps/docs/stories/public-api.mdx)) and is only removed in a major: when the last component stops reading one, add it to `KEPT_UNTIL_NEXT_MAJOR` in that spec, and the next major removes the tokens listed there. Text over a `tint` or `tint-strong` background takes `tint-text`: the plain `text` color is tuned for the page surfaces and can fall short of 4.5:1 on a tint.

## Server and client components

The package is built module by module, and each module keeps its own `'use client'` directive in the build. That lets a Next.js Server Component import from `@loica-ui/react` directly, including `<ThemeProvider>` in the root layout and the utilities (`themeToCssVars`, `defaultTheme`, the date and color helpers).

A module starts with `'use client'` when it:

- imports `createContext`, `Component` or `PureComponent` from React,
- calls a hook other than `useId`, `useMemo`, `useCallback` and `useDebugValue` (the ones React also provides on the server),
- renders a context `Provider`, or
- attaches an event handler to an element (`onClick={...}`), because a Server Component can't pass a function to an element (`Event handlers cannot be passed to Client Component props`). Forwarding the handlers a consumer passes in `...rest` is fine.

Nothing else gets the directive. The presentational components that have no parts (`Divider`, `Heading`, `Text`, `Skeleton`) and the pure helpers have none, so they also render on the server. A component that reads its texts with `useLabels`, or that shares `isStyled` with its parts through a context (`Loader`, `Badge`, `Card`, `List`), reads a context, so it is a client module; a Server Component can still render it. Don't add it defensively: once a module is a client module, a Server Component can only render it, not call anything else it exports.

`pnpm build` checks both sides of this in `packages/react/scripts/check-client-directives.mjs`: every module that needs the directive has it, none has it without need, and the built file of each module agrees with its source. Keep `export *` out of modules that have the directive, because Next.js doesn't support it there.

Props a Server Component passes to a client module have to be serializable, so anything that takes a callback (`DatePicker` requires `onValueChange`) needs a client parent. The directives live in the ESM build, which is what bundlers resolve. The CommonJS build is a single file and has none.

## Compound components

A component is compound only when the user composes it (see [Parts only where the user composes](#api-conventions)): `Tabs`, `Accordion`, `Modal`, `Select`, `Table`. A control, a status or a single piece (`Button`, `Loader`, `Checkbox`) is one component with props. When a component is compound, use **separate named exports with the component name as prefix**: `Tabs`, `TabList`, `Tab`, `TabPanels`, `TabPanel`. `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`.

Do **not** attach the parts to the root (`Accordion.Item`). A Client Component can't be dotted into from a Server Component: with `export const Accordion = Object.assign(Root, { Item })`, rendering `<Accordion.Item>` in a Server Component fails the Next.js build (`Could not find the module ".../accordion.tsx#Accordion#Item" in the React Client Manifest`). Separate exports work in both worlds and tree-shake individually.

The rest of the pattern:

- **One context per component that shares state**, in its own file (`<name>-context.ts`), created with `undefined` as default. The root provides it and the parts read it through a `use<Name>Context` hook that throws a clear error when a part is rendered outside the root. Memoize the context value.
- **Presentational compounds** (`Card`, `List`) have no state to share, so they have no context: their parts carry no Loica class, and the root styles them from its own class through their `data-loica-*` attributes (`.card > [data-loica-card-header]`), with the child combinator where the markup allows it so a nested `unstyled` one isn't styled. `variant="unstyled"` drops the class of the root, so the parts are bare too. The root sets the CSS variables (`--card-padding`) that the rules read. With no context and no hooks, the root and the parts are server modules: they render with no JavaScript in the browser, and a part works outside its root. `Table` rows and `AlertTitle` follow the same rule.
- **The root owns the state** and the shared options (`size`, `colorScheme`, `variant`). Parts read them from the context instead of repeating props.
- **Ids link the parts** (`aria-controls`, `aria-labelledby`) and come from `useId` in the part that owns them, as `AccordionItem` does for its trigger and its content.
- **Parts forward refs and accept `className` and `style`** like any other component.
- Use context, not `cloneElement`, to tell a part which one it is: `cloneElement` breaks when a child is wrapped in a component of the user. When a part needs its position, the root wraps every child in a context provider with `Children.map`, as `Stepper` does, so a part wrapped in a component of its own still finds its index.

[Accordion](packages/react/src/components/navigation/accordion) is the reference for a compound component: its contexts, its parts, the keyboard model, the ids and the ARIA wiring.

## Overlays

Modal, Drawer, Popover, Tooltip, Dropdown, Select, the pickers and Toast are built on the primitives in `src/overlay`. They have no dependencies and are internal: they are not exported from the package, so they can change until a component settles how it uses them.

| Primitive | What it does |
| --- | --- |
| `Portal` | Renders its children after mount (nothing on the server) into the closest `<ThemeProvider>` root, so the content inherits the tokens and the color mode. `container` overrides the target. |
| `useLayer(active, ownsFocus)` | Registers the overlay in a stack and returns `isTopmost()`, so nested overlays act one at a time. `ownsFocus: false` is for a popup that leaves the focus on its anchor (`Select`, `Tooltip`), so it doesn't stop a `Modal` below from trapping Tab. |
| `useDismiss` | Closes on Escape and on a press outside. List the trigger among `elements` so pressing it doesn't count as outside. `onDismiss` gets the reason and the event, so a nested overlay (a submenu) can tell which of the layers below the press landed on. |
| `useFocusTrap` | Moves the focus in when it activates, keeps Tab inside and gives the focus back on close (`returnFocus` takes the trigger, because Safari doesn't focus a button when clicked). |
| `useScrollLock` | Locks the page scroll and compensates for the scrollbar. It is reference counted, so stacked modals release it once. |
| `usePosition` | Places a `position: fixed` element next to an anchor, flipping and shifting to stay inside the viewport, and follows scroll, resize and size changes. `computePosition` is the same logic as a pure function. |
| `useFloatingPanel` | `useLayer`, `useDismiss` and `usePosition` together, for a panel anchored to a trigger (`Popover`, `Dropdown`, `Select`, the pickers). It keeps the panel element in state and returns its `isTopmost`. |
| `useOpenState` | The `open` / `defaultOpen` / `onOpenChange` state of an overlay, controlled or not. |
| `useControllableState` | The same for any value (`value` / `defaultValue` / `onValueChange`, an index, a page). Every root that has a value uses it. |
| `OverlayClose` | The close button, with its icon and its translatable `label`. Every component that closes or removes something renders it instead of a button of its own. |

The hooks take **elements**, not refs: keep them in state with a callback ref. The content of a `Portal` mounts after `open` becomes true, and a ref object wouldn't tell the hook when it appears.

```tsx
const [anchor, setAnchor] = useState<HTMLElement | null>(null)
const [floating, setFloating] = useState<HTMLElement | null>(null)
const isTopmost = useLayer(open)
useDismiss({ enabled: open, onDismiss: close, elements: [anchor, floating], isTopmost })
useFocusTrap(floating, { active: open, isTopmost, returnFocus: anchor })
useScrollLock(open && isModal)
const { style } = usePosition({ anchor, floating, enabled: open, placement })

return (
  <>
    <button ref={setAnchor}>Open</button>
    {open ? (
      <Portal>
        <div ref={setFloating} role="dialog" style={style}>...</div>
      </Portal>
    ) : null}
  </>
)
```

`Modal`, `Popover`, `Tooltip` and `Toast` are built this way, and they show the recipe: the root keeps the open state (controlled with `open` and `onOpenChange`, or uncontrolled), a trigger takes a single element and gives it its handlers and `aria-*` attributes through `cloneWithProps` in `src/overlay/trigger.ts` (which merges the refs and chains the handlers), and the content renders in a `Portal` only while it is open. A toast is the exception: `ToastProvider` keeps a list, renders one live region that is always in the page, and `useToast()` adds to it.

Each component still owns what these don't do: the role and ARIA wiring, hiding the rest of the page from assistive technology in a modal, and enter and exit transitions.

## Form controls

Form controls are **bare controls**: they render the control only and never their own label, helper text or error message. [`Field`](packages/react/src/components/form/field) wraps a control and provides those, wiring the accessibility attributes through `cloneElement`.

For that to work, a control has to:

- accept the `FieldControlProps` that `Field` injects: `id`, `aria-describedby`, `aria-invalid`, `disabled`, `readOnly` and `required`, and apply them to the actual element (the `<input>`, not a wrapper);
- forward its `ref` to that element, so it also works with form libraries such as react-hook-form;
- have **no label of its own**. `Checkbox`, `Radio` and `Toggle` are a single `<input>`, with no wrapper, and the visible text comes from `Field` (`<Field label="Accept" orientation="inline"><Checkbox /></Field>`), so there is one `<label>` per input. Two labels on one input is a violation in axe (`form-field-multiple-labels`). The exception is an option that is a box of its own inside a `RadioGroup` (`SegmentedControlItem`, `RadioCard`): it is the `<label>` of its radio, and the `Field` goes around the group. A control made of several elements (`Input` with addons, `NumberInput`, `PinInput`, `Slider`, `Rating`, the pickers) renders its wrapper, and still sends the `ref` and the `FieldControlProps` to its native control;
- stay independent of any form library. Add a spec with react-hook-form's `register` or `Controller` as `Input` and `DatePicker` do, but the component itself doesn't import it.
- go back to its `defaultValue` when its form is reset, by a reset button, `form.reset()` or React after a form action. A native input does it on its own; a control that keeps its value in state takes the `reset` that `useControllableState` returns and passes it to `useFormReset` with an element inside the form, and clears any other state that shows the value (a half-typed text, a list of rejected files). A controlled control is left alone. Add it to `src/tests/form-reset.spec.tsx`, which checks what the control shows and what `FormData` sends.

## Checklist

Copy it into the pull request description.

**API**
- [ ] `<Name>OwnProps` documented, and `<Name>Props` adds every native attribute of the root element
- [ ] `ref` goes to the root element; `className` and `style` work
- [ ] Has variants (`solid` and `outline` at least, when it makes sense) and a `Variants` story with one example per variant, `unstyled` included and bare
- [ ] `unstyled` is usable: the root and every part can take a class and keep the structure they need, and there are `Tailwind` and `Bootstrap` stories that prove it, in light and dark mode
- [ ] `variant="unstyled"` leaves only the user's classes
- [ ] The simple case closes on itself: simple, hybrid or compound, as [the rule](#api-conventions) says
- [ ] Parts only where the user composes; they are separate prefixed exports, with a context and a hook that throws outside the root when they share state (a presentational compound has no context: the root styles its parts through their `data-loica-*` attributes, so they stay server modules)
- [ ] Form controls accept `FieldControlProps` on the real element and forward the ref

**Styling**
- [ ] Only `--loica-*` tokens and local variables, no color math in JavaScript; colors come from `schemeVar(colorScheme, ...)`
- [ ] Every scale value the CSS reads exists in the theme; a missing one is added to the scale, and one no component reads any more waits for the next major in `KEPT_UNTIL_NEXT_MAJOR` (`src/tests/unread-tokens.spec.ts`)
- [ ] A measure is a theme token only when several components share it or it is part of a scale (`--loica-space-*`, `--loica-container-*`); the size of one component is a local variable with a default (`--sidebar-width`), documented in its story if the user can override it
- [ ] Media queries use the named breakpoints, `@media (--md)` and `@media (--below-md)` (`sm`, `md`, `lg`, `xl`, `2xl`), which the build writes from `defaultTheme.breakpoints`; stylelint rejects a literal width
- [ ] No literal `rem` in `padding`, `margin` or `gap`, no literal `font-size`, `z-index` of 10 or more, or transition time under a second: use `--loica-space-*`, `--loica-font-size-*`, `--loica-z-*` and `--loica-duration-*` (`pnpm lint` runs stylelint on the `*.module.css`)
- [ ] Looks right in light and dark mode, and with a custom `colorScheme`

**Accessibility**
- [ ] The right role, name and state (`aria-*`) for the pattern
- [ ] Fully usable with the keyboard, with a visible focus
- [ ] Right to left: the CSS uses logical properties (`margin-inline-start`, `inset-inline-end`, never `left` or `right`), a horizontal arrow key goes through `logicalKey(event.key, event.currentTarget)` of `src/overlay/direction` so it follows `dir`, an icon that points to a side is mirrored with `:dir(rtl)`, and a `RightToLeft` story and a spec set `dir="rtl"` on the document
- [ ] Overlays share one `useLayer` between `useDismiss` and `useFocusTrap`, and return the focus to the trigger
- [ ] No violations in light and dark mode: `pnpm --filter @loica-ui/docs check:a11y <name>` passes, and the open overlays are clean in the accessibility panel

**Tests**
- [ ] Specs cover rendering, props, refs, keyboard and error paths; coverage stays above the 90% threshold (`pnpm test:coverage`)
- [ ] `pnpm lint` and `pnpm build` pass (the build includes the `'use client'` check)

**Docs**
- [ ] Story with `autodocs`, a description, the `argTypes` the Controls panel needs (`pnpm dev` shows the Controls of the `Default` story as a playground on the docs page, only the props that have a `control`, so give one to the props worth trying and `control: false` to the rest; the published docs don't show it) and the main variations, in the usual order (the docs page, its API reference and its Source link are generated from it)
- [ ] The card of the [Components](apps/docs/stories/components.mdx) overview has its picture: add an entry for the component to `apps/docs/src/component-previews.tsx`, in alphabetical order, with a small and static example built from Loica components (`pnpm lint` fails when one is missing). The card is a picture, so the example shows the component at rest: it fits the card without being cut (about 8 rem of height, at three quarters of its size) and nothing in it moves, which `globals.css` of the docs makes sure of for animations and transitions. A component that has no page of its own, as `useConfirm`, has no card
- [ ] The component is listed alphabetically in `packages/react/README.md` (the scaffold already adds it to the root README)
- [ ] Added after 1.0: the component, part or prop has `@since <major>.<minor>` in its JSDoc

**Release**
- [ ] Exported from `src/index.ts` and listed in `src/tests/index.spec.ts` (the scaffold does both)
- [ ] A case in `src/tests/server.spec.tsx`, with its parts and, for an overlay, a second case with it open (the spec fails until a new export has one)
- [ ] Changeset added with `pnpm changeset`: `minor` for a new component (`major` only with a breaking change, see [Public API](apps/docs/stories/public-api.mdx))
- [ ] Used in the two examples under `apps/` (`example-vite` and `example-next-app`) where it fits the demo, in the same pull request: they depend on the workspace package, and `pnpm check:examples` builds them against it
