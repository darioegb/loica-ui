# @loica-ui/react

## 1.12.0

### Minor Changes

- [#556](https://github.com/darioegb/loica-ui/pull/556) [`4efce2f106647d9c6c8282348758c34cbd584a5c`](https://github.com/darioegb/loica-ui/commit/4efce2f106647d9c6c8282348758c34cbd584a5c) Thanks [@darioegb](https://github.com/darioegb)! - New `clearable` prop of the `DatePicker`: a button next to the one of the calendar that clears the value and gives the focus back to the field. It shows only while there is a value and the field is not `disabled` or `readOnly`, and its name is the new `datePicker.clear` text of the `LocaleProvider`. In a `DatePickerInput` with its own parts, place it with the new `DatePickerClear`.

- [#561](https://github.com/darioegb/loica-ui/pull/561) [`d863f76e0bba9fe8d02c84907c638fdb06d83a73`](https://github.com/darioegb/loica-ui/commit/d863f76e0bba9fe8d02c84907c638fdb06d83a73) Thanks [@darioegb](https://github.com/darioegb)! - The format of the date that the `DatePicker` shows in the placeholder and reads to screen readers can use the letters of the language, with the new `formatDay`, `formatMonth` and `formatYear` texts of `datePicker` in the `LocaleProvider`. The bundled languages have them, so with their messages the placeholder changes: `dd/mm/aaaa` in Spanish and Portuguese, `jj/mm/aaaa` in French, `gg/mm/aaaa` in Italian and `TT.MM.JJJJ` in German. `displayFormat` still takes `dd`, `mm` and `yyyy`, and a `placeholder` of your own is not touched.

- [#562](https://github.com/darioegb/loica-ui/pull/562) [`40cdaad5a247f61e1d1a5a1cfab206876f572684`](https://github.com/darioegb/loica-ui/commit/40cdaad5a247f61e1d1a5a1cfab206876f572684) Thanks [@darioegb](https://github.com/darioegb)! - New `RadioCard` component: an option of a `RadioGroup` as a card, for a choice that needs more than a word, such as a shipping method or a plan. It has a `label`, a `description` and room at the end for a price, and a press anywhere on it chooses it. It holds a native radio, so the keyboard, the forms and the value of the `RadioGroup` work as they do with a `Radio`.

### Patch Changes

- [#556](https://github.com/darioegb/loica-ui/pull/556) [`4efce2f106647d9c6c8282348758c34cbd584a5c`](https://github.com/darioegb/loica-ui/commit/4efce2f106647d9c6c8282348758c34cbd584a5c) Thanks [@darioegb](https://github.com/darioegb)! - `DatePicker` clears its value when the user empties the field: it calls `onValueChange` with `{ startDate: null, endDate: null }`. Before, the field looked empty but the form kept the previous date and sent it. If your handler assumed that `startDate` was never `null` again after a date was chosen, it can now get it.

- [#556](https://github.com/darioegb/loica-ui/pull/556) [`4efce2f106647d9c6c8282348758c34cbd584a5c`](https://github.com/darioegb/loica-ui/commit/4efce2f106647d9c6c8282348758c34cbd584a5c) Thanks [@darioegb](https://github.com/darioegb)! - `DatePicker` no longer calls `onValueChange` with the date the user typed when the parent changes the value after it, such as the `reset()` of a form or a "Clear" button outside the field. Before, the old date came back into the form.

- [#559](https://github.com/darioegb/loica-ui/pull/559) [`e34b1cd76d4109bae2583a92dc6abaa03ef7f7c4`](https://github.com/darioegb/loica-ui/commit/e34b1cd76d4109bae2583a92dc6abaa03ef7f7c4) Thanks [@darioegb](https://github.com/darioegb)! - The buttons of the `Paginator` are easier to press on a narrow screen. Below `40rem` they shrank to 22 px (`sm`) and 28 px (`md`) with no space between them; now they are at least 32 px wide in every size and keep their gap, and the row shows fewer pages to make room. When not even the ellipses fit it shows only the current page between the buttons, and a `Paginator` inside a flex container no longer grows past it.

- [#557](https://github.com/darioegb/loica-ui/pull/557) [`c2f608b6457254fa155d9ac334d84e8ef51dc611`](https://github.com/darioegb/loica-ui/commit/c2f608b6457254fa155d9ac334d84e8ef51dc611) Thanks [@darioegb](https://github.com/darioegb)! - `TableHead` follows its `align`. The rule that starts the text of a head came after the ones of `align` and won over them, so `align="center"` and `align="end"` did nothing, and in the `striped` variant they did nothing in the cells of the footer either. A head or a footer cell that already had `align` now moves to that side, over the cells of its column.

## 1.11.0

### Minor Changes

- [#549](https://github.com/darioegb/loica-ui/pull/549) [`77269d2012e1e016b6aef3e9f3260f958568018b`](https://github.com/darioegb/loica-ui/commit/77269d2012e1e016b6aef3e9f3260f958568018b) Thanks [@darioegb](https://github.com/darioegb)! - `CommandPalette` takes `search` and `onSearchChange`, the names `Select` and `Autocomplete` already use for the text of the search, with the meaning `query` and `onQueryChange` have. `query` and `onQueryChange` still work and are marked as deprecated, and the new names win when both are set; they stay for the rest of 1.x and go away in 2.0 (#547).

### Patch Changes

- [#550](https://github.com/darioegb/loica-ui/pull/550) [`3e0ef7f344c14e4152a05540aeb355f7166dfa46`](https://github.com/darioegb/loica-ui/commit/3e0ef7f344c14e4152a05540aeb355f7166dfa46) Thanks [@darioegb](https://github.com/darioegb)! - `Slider`, `PinInput`, `NumberInput`, `TimePicker`, `ColorPicker`, `Rating` and `FileUpload` go back to their `defaultValue` when their form is reset, like `Select` and `Autocomplete` already did. That covers a reset button, `form.reset()` and the reset React 19 does after a form action. Before, they kept showing and sending the value the user had chosen; a `Rating` sent its default but still showed the stars of the new value. `FileUpload` also clears its rejected files. As in `Select` and `Autocomplete`, a reset calls `onValueChange` with the default, and a controlled control is left alone (#548).

- [#540](https://github.com/darioegb/loica-ui/pull/540) [`ed3b240a09751a196f35abe8a23c2bf8a9946ded`](https://github.com/darioegb/loica-ui/commit/ed3b240a09751a196f35abe8a23c2bf8a9946ded) Thanks [@darioegb](https://github.com/darioegb)! - Document how `NumberInput` `precision` works with `formatValue` and `numberFormat`: `precision` rounds the number and sets the numeric keyboard, and the text is the one the format writes. A percentage counts the decimals of the number.

## 1.10.1

### Patch Changes

- [#544](https://github.com/darioegb/loica-ui/pull/544) [`bae002e0d8741fa3703d0e8dab3603a52f722f2c`](https://github.com/darioegb/loica-ui/commit/bae002e0d8741fa3703d0e8dab3603a52f722f2c) Thanks [@darioegb](https://github.com/darioegb)! - Fix the per-component stylesheets (`@loica-ui/react/css/<name>.css`) so a dependency imported again later no longer overrides the sheets that build on it. Each sheet now lives in a sublayer of `loica` (`loica.d0`, `loica.d1`...) as deep as its imports, so a component's own rules win over those of the components it renders in whatever order the app imports them. For example, the previous and next buttons of the Paginator are 40px wide again when the app imports `paginator.css` before `tabs.css`.

## 1.10.0

### Minor Changes

- [#538](https://github.com/darioegb/loica-ui/pull/538) [`9d61f839bec30510992546c16164bb53475951a3`](https://github.com/darioegb/loica-ui/commit/9d61f839bec30510992546c16164bb53475951a3) Thanks [@darioegb](https://github.com/darioegb)! - `RichTextEditor` takes **allowedFormats** and **linkPolicy**. `allowedFormats` lists the formats the content can have, by the names of the tools: the toolbar hides the rest, the keyboard and typing shortcuts ignore them, and what is pasted or given as `value` loses them, so a pasted `<h1 style="text-align:center">` becomes a heading that the list allows. `linkPolicy` limits the `schemes` of a link and whether it can be `relative`. The link field now marks an address the editor would not keep (a `javascript:` one, for instance) as invalid instead of accepting it and dropping it from the HTML.

- [#538](https://github.com/darioegb/loica-ui/pull/538) [`90c914b57f5ebf9600073141742326c3e5f446d8`](https://github.com/darioegb/loica-ui/commit/90c914b57f5ebf9600073141742326c3e5f446d8) Thanks [@darioegb](https://github.com/darioegb)! - New `RichTextContent` component: it shows the content of a `RichTextEditor` as read-only text. It is a server component that reads the HTML with the parser of `sanitizeRichText` and draws React elements, never inserted HTML, so a page that only shows the content ships no JavaScript and no script, handler or unsafe link in the HTML can reach it. It takes the same `allowedFormats`, `linkPolicy` (with the `rel` and `target` for every link) and `maxLength` as the editor.

- [#538](https://github.com/darioegb/loica-ui/pull/538) [`c8545cbd21ffaf8e378691c594dcde8f9e6479b0`](https://github.com/darioegb/loica-ui/commit/c8545cbd21ffaf8e378691c594dcde8f9e6479b0) Thanks [@darioegb](https://github.com/darioegb)! - `RichTextEditor` takes **maxLength**, the most characters of text the content can have, counted like the `maxLength` of an input with one for each break between paragraphs. Typing and pasting stop at the limit without cutting the end of the content, and a `value` that is longer loses its end.

- [#538](https://github.com/darioegb/loica-ui/pull/538) [`3cba271ba4435ad7418530157128954096768ab5`](https://github.com/darioegb/loica-ui/commit/3cba271ba4435ad7418530157128954096768ab5) Thanks [@darioegb](https://github.com/darioegb)! - `sanitizeRichText(html, options)` cleans HTML with the rules of the `RichTextEditor` and runs on the server: it keeps what the editor can write, drops everything else and writes it back with the markup of the editor. It takes the same `allowedFormats`, `linkPolicy` and `maxLength` as the editor, and the new `rel` and `target` of the `linkPolicy` go on every link it writes. `getRichTextLength(html)` counts the text the way `maxLength` does, to validate a length on the server. Where there is no `DOMParser` (Node, a Server Action, an edge runtime) the HTML is read with a parser of its own that follows the HTML spec for what the editor produces and for the usual pastes from Word and Google Docs; `htmlToMarkdown` uses it too, so it no longer needs a browser.

## 1.9.0

### Minor Changes

- [#533](https://github.com/darioegb/loica-ui/pull/533) [`e72373aa2b3956f9b460c2f8e7672fd3e3c891c5`](https://github.com/darioegb/loica-ui/commit/e72373aa2b3956f9b460c2f8e7672fd3e3c891c5) Thanks [@darioegb](https://github.com/darioegb)! - Add `DataGrid`, a grid that draws only the rows in view, so ten thousand rows scroll as smoothly as ten, with no dependencies. Its rows have a fixed height (`size` or `rowHeight`) under a sticky header, and its `columns` can be sorted (the same `{ column, direction }` as the `Table`), resized with the pointer or with Shift and the arrow keys, and pinned to the start or the end. `selectable` adds a `Checkbox` column with a select all in the header. For data on a server, `manualSort` leaves the rows in the order they come while the header still reports the sort, and `onEndReached` is called when the rows in view get within a screen of the last one, so the page can load more. It follows the WAI-ARIA grid pattern: one tab stop, the arrow keys, Home, End and Page Up and Down move between cells, and `aria-rowcount` and `aria-rowindex` tell a screen reader the real position of every row. The texts come from the `dataGrid` key of the `LocaleProvider`, in the five languages that ship with the library.

## 1.8.1

### Patch Changes

- [#528](https://github.com/darioegb/loica-ui/pull/528) [`2cbaafdd1aee819f870b86f8423b2cd1c9dbbf73`](https://github.com/darioegb/loica-ui/commit/2cbaafdd1aee819f870b86f8423b2cd1c9dbbf73) Thanks [@darioegb](https://github.com/darioegb)! - A `Button` in the `addonBefore` or the `addonAfter` of an `Input` is now part of the field. The addon drew its own box (padding, a muted background and a border) around the button, so a search form looked like a button inside a box. When an addon holds a `Button`, the box is gone and the button takes the corner of the field and shares its border. Addons with text or an icon do not change.

## 1.8.0

### Minor Changes

- [#523](https://github.com/darioegb/loica-ui/pull/523) [`d75dd2ad0ef3b3945760569f191b8ff2c246eba7`](https://github.com/darioegb/loica-ui/commit/d75dd2ad0ef3b3945760569f191b8ff2c246eba7) Thanks [@darioegb](https://github.com/darioegb)! - The `mask` of `Input` can be a function `(value) => string`, for a value with no fixed pattern such as an ID number or a phone number with an area code of a different length: it receives the text of the field and returns it formatted, and it must give the same result when it formats its own output. `applyMask` takes a function too, and the types `MaskDefinition` and `MaskFormatter` are exported. A masked `Input` that is uncontrolled no longer keeps a state of its own, so it works with `register` of react-hook-form: the default values of the form show formatted, where the field used to show empty. A value written into the DOM without an event, such as the one of `reset()`, is formatted on the next render. `useMask` returns a `ref` for that and a `defaultValue` for an uncontrolled field, so spread both on the input.

- [#522](https://github.com/darioegb/loica-ui/pull/522) [`e65765846c958ec1543abe1732655030986219f5`](https://github.com/darioegb/loica-ui/commit/e65765846c958ec1543abe1732655030986219f5) Thanks [@darioegb](https://github.com/darioegb)! - Lower the default minimum width of `Input`, `Textarea` and `Select` from `18rem` to `12rem`, the floor `NumberInput` already had. A field in a row or a narrow container no longer holds the row open and overflows it (a search form with a button beside the field pushed the button out). The floor is the new `--loica-field-min-width` token (`fields.minWidth` in the theme), which `NumberInput` reads too, and `--field-min-width` on a single field still wins over it. Fields that fill their parent look the same. Only a layout where the parent takes its width from the field, such as a shrink-to-fit flex item, gets a narrower field; set `--loica-field-min-width: 18rem` in your theme, or `--field-min-width: 18rem` on a field or a parent, to keep the old floor.

## 1.7.0

### Minor Changes

- [#517](https://github.com/darioegb/loica-ui/pull/517) [`4a01b80c5eb4ece6b8124a429cc7b2d05797c0a2`](https://github.com/darioegb/loica-ui/commit/4a01b80c5eb4ece6b8124a429cc7b2d05797c0a2) Thanks [@darioegb](https://github.com/darioegb)! - `DatePicker` takes `picker="month"` to pick only a month of a year, for a billing period, a card expiry or a report month. The calendar opens on the months with no days, the button of the year opens the years, and the arrows move a year at a time. A picked month calls `onValueChange` with its first day as `startDate`, and the input takes a format with no day (`mm/yyyy` in the order of the `locale`, or your own `displayFormat`), so a month can be typed too. `minDate` and `maxDate` disable the months and the years that fall entirely outside them, and the months and the years can be reached with the arrow keys. `range` is ignored on a month picker. The `datePicker` texts of the `LocaleProvider` add `previousYear` and `nextYear`, optional and translated in the bundled languages, and the month and year options of `DatePickerMonths` and `DatePickerYears` give a `disabled` flag. In a day picker the list of years now starts at the year the calendar shows, and the months outside `minDate` and `maxDate` are disabled in its list of months.

- [#512](https://github.com/darioegb/loica-ui/pull/512) [`4f8e14a3abeeab990cb931bf494e86c310cde36b`](https://github.com/darioegb/loica-ui/commit/4f8e14a3abeeab990cb931bf494e86c310cde36b) Thanks [@darioegb](https://github.com/darioegb)! - A controlled `NumberInput` keeps showing what the user types while the field has focus, even when `onValueChange` does not take that number, and goes back to `value` when the field loses focus or on <kbd>Enter</kbd>. A field that cannot be empty (or a value you refuse) can now be emptied and rewritten with no draft of your own in the app. A `value` you set to another number while the user types, such as a clamped one or a reset, still shows at once, and `aria-valuenow` follows `value`.

- [#510](https://github.com/darioegb/loica-ui/pull/510) [`6cfae9ad97d72ce9dd9d319f9bd7b2a9830988d1`](https://github.com/darioegb/loica-ui/commit/6cfae9ad97d72ce9dd9d319f9bd7b2a9830988d1) Thanks [@darioegb](https://github.com/darioegb)! - `NumberInput` takes `jumpKeys`. It is `true` by default, so <kbd>Home</kbd> and <kbd>End</kbd> still jump to `min` and `max`; with `jumpKeys={false}` they move the caret as in any text field, which suits a quantity whose `max` is the stock. A new `Quantity` story shows it.

- [#509](https://github.com/darioegb/loica-ui/pull/509) [`10b7d7bcf5adfece9cd962c740d34359e31a52b3`](https://github.com/darioegb/loica-ui/commit/10b7d7bcf5adfece9cd962c740d34359e31a52b3) Thanks [@darioegb](https://github.com/darioegb)! - `Select` takes `className` and `style`. They go to the `SelectTrigger` it draws for `options`, so a width class or a CSS variable such as `--field-min-width` needs no wrapper `div` or global CSS. With a `SelectTrigger` of your own as a child they have no effect: give it the class there.

- [#511](https://github.com/darioegb/loica-ui/pull/511) [`fbb547671bcc40c2098e4235b5fdab0dd13ceb6a`](https://github.com/darioegb/loica-ui/commit/fbb547671bcc40c2098e4235b5fdab0dd13ceb6a) Thanks [@darioegb](https://github.com/darioegb)! - `TableHead` and `TableCell` take `hideBelow`, a breakpoint of the theme (`sm`, `md`, `lg`, `xl` or `2xl`). The cell is hidden on a screen narrower than it, so the secondary columns of a table can leave a phone with no media query or Tailwind class of your own. Give it to the head and to every cell of the column; it works in every variant, `unstyled` included, and a `display` class of yours wins over it. A new `HiddenColumns` story shows it.

### Patch Changes

- [#513](https://github.com/darioegb/loica-ui/pull/513) [`be06ee602e6c7a65c1e28f2e51c787b89a792808`](https://github.com/darioegb/loica-ui/commit/be06ee602e6c7a65c1e28f2e51c787b89a792808) Thanks [@darioegb](https://github.com/darioegb)! - In a narrow container, the action of an `Alert` goes under the text instead of squeezing it. The `Alert` now wraps its row: when the text would be left narrower than `8rem` beside the action, the action moves to a second line, and the dismiss button follows it to the end of that line. It does this with no container query, so an `Alert` that has no width of its own (in a flex row, a column with `align-items: start` or a fixed banner) does not collapse. A wide `Alert` looks as it did, and the `Alert` page has a new `NarrowContainer` story.

- [#514](https://github.com/darioegb/loica-ui/pull/514) [`918d0f8139b23550558eabdba2b02b88af350ef4`](https://github.com/darioegb/loica-ui/commit/918d0f8139b23550558eabdba2b02b88af350ef4) Thanks [@darioegb](https://github.com/darioegb)! - Carousel: autoplay pauses while a finger is on the carousel, so it no longer takes the slide from under a swipe on a touch screen.

- [#514](https://github.com/darioegb/loica-ui/pull/514) [`0f6a694f55ddefd843bf70862900478f8cabb7fb`](https://github.com/darioegb/loica-ui/commit/0f6a694f55ddefd843bf70862900478f8cabb7fb) Thanks [@darioegb](https://github.com/darioegb)! - Carousel: a swipe that starts on the previous or next button over the slides now moves the carousel, with the slides following the finger, and the buttons that are disabled no longer catch a touch.

- [#508](https://github.com/darioegb/loica-ui/pull/508) [`caf278a1a45b2ebc97fbcdd60aeb12561b25f51d`](https://github.com/darioegb/loica-ui/commit/caf278a1a45b2ebc97fbcdd60aeb12561b25f51d) Thanks [@darioegb](https://github.com/darioegb)! - Keep a `Select` and a `NumberInput` inside a narrow column, and keep the empty message of a `Table` in view. The `Select` took its minimum width from the width of the screen (`min(18rem, 100vw - 2rem)`), so it overflowed a column narrower than that; it now uses the width of its parent, like the `Input`. The `Select` and the `NumberInput` also read `--field-min-width`, as the `Input` does, so `--field-min-width: 0` plus a `width` sizes them (the Select page and the NumberInput page say so), and a `Table` that sets it for its cells reaches them too. The defaults do not change. In a `Table` that scrolls sideways, the message of a `TableEmpty` stayed centered in the whole table and went out of view; it now stays inside the visible part of the box.

## 1.6.0

### Minor Changes

- [#484](https://github.com/darioegb/loica-ui/pull/484) [`1004e32e6d846887198ee21f4fa1688d705e264c`](https://github.com/darioegb/loica-ui/commit/1004e32e6d846887198ee21f4fa1688d705e264c) Thanks [@darioegb](https://github.com/darioegb)! - Warn in development when a component renders without its CSS. With the per-component stylesheets (`@loica-ui/react/css/<name>.css`), forgetting one rendered the component unstyled with no error; now the console says, once for each stylesheet, which one to import. Every sheet sets a `--loica-css-<name>` custom property on `:root` that the check reads, so a sheet that another one imports counts. The check is removed from the production build by the bundler (`process.env.NODE_ENV`) and skipped in tests (`NODE_ENV` is `test`, or jsdom or happy-dom), where no stylesheet is ever loaded. `styles.css` is now documented as the way to start, and the per-component sheets as an optimization.

- [#497](https://github.com/darioegb/loica-ui/pull/497) [`507bd38c6c85b091d6559888ae6bc1d0f0a625b1`](https://github.com/darioegb/loica-ui/commit/507bd38c6c85b091d6559888ae6bc1d0f0a625b1) Thanks [@darioegb](https://github.com/darioegb)! - `NumberInput` takes `formatValue` and `parseValue`, the names `Slider` and `ProgressBar` already use, with the meaning `format` and `parse` have. `format` and `parse` still work and are marked as deprecated, and the new names win when both are set; they stay for the rest of 1.x and go away in 2.0 (#376). `numberFormat(locale, options)` gives the new names and the old ones, so spreading it on a `NumberInput` keeps working. The API reference now shows a "Deprecated" badge on a prop with `@deprecated`.

- [#496](https://github.com/darioegb/loica-ui/pull/496) [`b9ef97dc4225f159bd112a7bed957f8926d750ea`](https://github.com/darioegb/loica-ui/commit/b9ef97dc4225f159bd112a7bed957f8926d750ea) Thanks [@darioegb](https://github.com/darioegb)! - Add `getHref` to `Paginator`. It gets a page number and returns its URL, and every `PaginatorPage`, `PaginatorPrevious`, `PaginatorNext`, `PaginatorFirst` and `PaginatorLast` renders a link (an `<a>`, or the link of the `LinkProvider`) to that page instead of a button, so Ctrl+click opens a page in another tab and a crawler finds the pages. A plain click still calls `onPageChange` and does not prevent the default, a click that opens the page somewhere else does not change the current one, and a part that goes nowhere has no `href`. The page size select is not a link.

- [#493](https://github.com/darioegb/loica-ui/pull/493) [`3871554988e1901119bb0e3dd3401a443cb40222`](https://github.com/darioegb/loica-ui/commit/3871554988e1901119bb0e3dd3401a443cb40222) Thanks [@darioegb](https://github.com/darioegb)! - `Paginator` takes an `onChange({ page, pageSize })` that is called once for each change the user makes, with the page and the page size together. Changing the page size changes the page too, so `onPageSizeChange` and `onPageChange` are called one after the other and an app that keeps both in the URL or in a request had to merge them. `onChange` is called after those two, which work as before.

### Patch Changes

- [#495](https://github.com/darioegb/loica-ui/pull/495) [`5e99ebb2e46ddd696f87bb47f0d4561b635d28a9`](https://github.com/darioegb/loica-ui/commit/5e99ebb2e46ddd696f87bb47f0d4561b635d28a9) Thanks [@darioegb](https://github.com/darioegb)! - Document the minimum width of the text fields. `Input` and `Textarea` never get narrower than `--field-min-width` (18 rem, or the width of their parent when that is smaller), so a `width` below it does nothing; the Input and Textarea pages now say how to size a field, and the Input page has two new examples: a search form with the button in `addonAfter`, and a field next to a button in a row.

- [#498](https://github.com/darioegb/loica-ui/pull/498) [`916afce862c72367eefa68b35a284d41f398a7b6`](https://github.com/darioegb/loica-ui/commit/916afce862c72367eefa68b35a284d41f398a7b6) Thanks [@darioegb](https://github.com/darioegb)! - Stop Safari on iOS from zooming the page when a text field takes the focus. iOS zooms in on any field with text smaller than 16px, and it does not zoom back out. The `sm` size of `Input`, `Textarea`, `NumberInput`, `PinInput` and `RichTextEditor`, the search box of an open `Select`, and the `md` size of `Input` on a page whose text is smaller than 16px (it inherits the size) were under that. `Autocomplete`, `ColorPicker`, `DatePicker` and `TimePicker` share the `Input` styles, so they are fixed too. On a touch screen (`pointer: coarse`) those sizes are now 16px; a mouse keeps the sizes it had, and `lg` is unchanged.

## 1.5.0

### Minor Changes

- [#482](https://github.com/darioegb/loica-ui/pull/482) [`54d420e8369d7408701aa90e4681a8e34ef1c25e`](https://github.com/darioegb/loica-ui/commit/54d420e8369d7408701aa90e4681a8e34ef1c25e) Thanks [@darioegb](https://github.com/darioegb)! - Add `Autocomplete`, a text field that suggests options as the user types and accepts a text that is not in the list, such as a city, a tag or an email address. Its value is the text (`value`, `defaultValue` and `onValueChange`), and choosing an option puts its label in the field and gives the option to `onOptionSelect`. It is the WAI-ARIA editable combobox with a list, built on `Input` and on the list of `Select`: no option is active while the user types, so Enter keeps the text; the list filters ignoring case and accents, or follows a search on a server with `filter={false}`, `loading` and `onSearchChange`, which is called when the user types and not when they choose an option. It is a hybrid: given `options` it draws everything, and with `AutocompleteInput`, `AutocompleteContent`, `AutocompleteList`, `AutocompleteOption`, `AutocompleteLoading` and `AutocompleteEmpty` you write the structure. It works inside a `Field` and with react-hook-form, takes its texts from the `select` and `loader` entries of the `LocaleProvider`, and has the `outline`, `filled`, `underline` and `unstyled` variants and the `sm`, `md` and `lg` sizes.

  The per-component stylesheets now include one for a component that has no CSS of its own and renders others, so `@loica-ui/react/css/autocomplete.css` and `@loica-ui/react/css/confirm.css` exist and bring the CSS of what they render.

- [#481](https://github.com/darioegb/loica-ui/pull/481) [`daeef4f39dcf4afbe845f888bc18f96f61e649b3`](https://github.com/darioegb/loica-ui/commit/daeef4f39dcf4afbe845f888bc18f96f61e649b3) Thanks [@darioegb](https://github.com/darioegb)! - Add the texts of five languages, one entry point each: `@loica-ui/react/locales/de`, `es`, `fr`, `it` and `pt` (Brazilian Portuguese). Each exports a complete `LocaleMessages` that you give to the provider, `<LocaleProvider locale='es' messages={es}>`, so an app no longer translates every group by hand; a language you do not import is not in your bundle, and the messages of your app still win over it. The numbers inside a text and its plurals follow the language, with `Intl.NumberFormat` and `Intl.PluralRules`. `LocaleMessages`, the type of a complete set of texts, is exported too, to write a language of your own.

- [#479](https://github.com/darioegb/loica-ui/pull/479) [`5da46ad53ae3187b6f65875bfd470b43e5cd9196`](https://github.com/darioegb/loica-ui/commit/5da46ad53ae3187b6f65875bfd470b43e5cd9196) Thanks [@darioegb](https://github.com/darioegb)! - Add `RichTextEditor`, a rich text editor with no dependencies: paragraphs, headings, lists, quotes and code blocks, with bold, italic, underline, inline code and links, three font families, three font sizes and four text alignments. It is a form control that reads and reports HTML (`value`, `defaultValue` and `onValueChange`), works inside a `Field`, has the `outline`, `filled`, `underline` and `unstyled` variants and the `sm`, `md` and `lg` sizes, takes its texts from the `LocaleProvider` (`richTextEditor`), and cleans what is pasted from Word and Google Docs. It is a hybrid: without children it renders its toolbar and content, and with `RichTextEditorToolbar`, `RichTextEditorGroup`, `RichTextEditorTool` and `RichTextEditorContent` you choose the tools, move the toolbar or add buttons of your own. `htmlToMarkdown` converts its HTML into Markdown.

## 1.4.1

### Patch Changes

- Fix the `Tour` on small screens: when its target is so large that the panel would leave the screen or cover it, the panel now docks at the bottom of the screen instead of being squashed or pushed out of view, and a target taller than the screen scrolls to its start. Fix the popup of `ColorPicker`, which opened behind a `Drawer` or a `Modal` and could not be seen.

## 1.4.0

### Minor Changes

- [#469](https://github.com/darioegb/loica-ui/pull/469) [`8d0002058f54a632d24cab7272021a92407a3e28`](https://github.com/darioegb/loica-ui/commit/8d0002058f54a632d24cab7272021a92407a3e28) Thanks [@darioegb](https://github.com/darioegb)! - New `ColorPicker`: a field to type a color, with a button that opens a panel to pick it, or only the panel with `panel`. The panel has an area for the saturation and the brightness that the pointer and the arrow keys move, a slider for the hue, fields for the hex color or for the channels of `rgb` and `hsl` (`format`), a slider and a field for the opacity with `alpha`, `swatches` to pick with one click and an eyedropper where the browser has one. The value is a string in the `format`, controlled or not, and the field reads any format and takes what is typed when it loses the focus. It is built from parts (`ColorPickerInput`, `ColorPickerPanel`, `ColorPickerArea`, `ColorPickerHue`, `ColorPickerAlpha`, `ColorPickerChannels`, `ColorPickerSwatches` and `ColorPickerEyeDropper`) with `solid`, `outline` and `unstyled` looks, and its texts come from the `colorPicker` key of the `LocaleProvider`.

- [#472](https://github.com/darioegb/loica-ui/pull/472) [`f90f3fa4ec986fa18cee4b90568b1737e2e8149d`](https://github.com/darioegb/loica-ui/commit/f90f3fa4ec986fa18cee4b90568b1737e2e8149d) Thanks [@darioegb](https://github.com/darioegb)! - `Dropdown` has submenus and can be a context menu. A `DropdownSub` holds a `DropdownSubTrigger`, the item that opens it and shows an arrow, and a `DropdownSubMenu`, the menu that opens beside it, with the items, groups and separators of the `Dropdown` and more submenus. It opens when the pointer stays on the item (`delay` sets how long), with a click and with `ArrowRight`, `Enter` or `Space` (`ArrowLeft` when the text runs right to left). The pointer can cross the other items on its way to the submenu without closing it. `ArrowLeft` and `Esc` close one level and give the focus back to its item, `Tab` closes the whole menu, and selecting an item closes it too. With `trigger="contextmenu"` the `DropdownTrigger` is an area, not a button, and the menu opens where the secondary button is pressed, below the element that has the focus with the context menu key or `Shift` + `F10`, or with a long press on a touch screen. The menu is the same `DropdownMenu`, so it has the same items and submenus.

- [#467](https://github.com/darioegb/loica-ui/pull/467) [`d33e9f847aeaa6bca654282694e3c9c24bb5daaa`](https://github.com/darioegb/loica-ui/commit/d33e9f847aeaa6bca654282694e3c9c24bb5daaa) Thanks [@darioegb](https://github.com/darioegb)! - `Select` can search on a server. `onSearchChange` gets the text of the search each time it changes (and an empty string when the list closes), `filter={false}` shows the options you pass instead of hiding the ones that don't match, and `loading` shows a `Loader` in the list, marks it busy and holds back the empty message while the options arrive. With the filter off, the select remembers the text of the chosen options, so they stay in the field when the next results don't have them, and the active option moves to the first of the new results. The `Loader` is a new part, `SelectLoading`, and takes its name from the `loader` text of the `LocaleProvider`.

- [#473](https://github.com/darioegb/loica-ui/pull/473) [`beab0051182691387fc2967adcfe5aabd09a781d`](https://github.com/darioegb/loica-ui/commit/beab0051182691387fc2967adcfe5aabd09a781d) Thanks [@darioegb](https://github.com/darioegb)! - New `Splitter`, `SplitterPanel` and `SplitterHandle`: panels the user resizes by dragging the handle between them, side by side or one under the other. Sizes are in percent, with `minSize` and `maxSize` on each panel, and the app can control them with `sizes` and `onSizesChange` or save them with `onResizeEnd`. The handle is a window splitter of WAI-ARIA: it takes the focus, reports the size of the panel before it, and moves with the arrow keys, `Home` and `End`. A `collapsible` panel closes with `Enter` on the handle, a double click or a drag under half of its `minSize`. It works with the pointer and with touch, and follows the direction of the text. The `LocaleProvider` takes the name of the handle with `splitter.resize`.

- [#470](https://github.com/darioegb/loica-ui/pull/470) [`519b2c6192aa93d31b9fa8deae008653d2a85c79`](https://github.com/darioegb/loica-ui/commit/519b2c6192aa93d31b9fa8deae008653d2a85c79) Thanks [@darioegb](https://github.com/darioegb)! - New `Tour`, a guided tour: steps that point to an element of the page (a CSS selector, an element or a ref) with a spotlight, and a panel with the progress and the buttons to go back, go on and skip. The panel opens next to the target, flips to stay inside the screen and follows it on scroll and resize, and the target scrolls into view. A step with no target shows centered. While it is open the rest of the page is blocked, as in a modal, except for the target of a step that sets `interactive`. The focus moves to the panel on each step and goes back to where it was when the tour closes, and `Esc` closes it. `open` and `step` work controlled or not, and `onClose` gets `finish`, `skip` or `escape`, so the app can remember that the user saw it. Its texts come from the `tour` key of the `LocaleProvider`, and the parts (`TourSpotlight`, `TourPanel`, `TourTitle`, `TourContent`, `TourProgress`, `TourPrevious`, `TourNext` and `TourSkip`) can be composed.

### Patch Changes

- [#466](https://github.com/darioegb/loica-ui/pull/466) [`8306a6ec7974d7221e58e3c2d55cc1bc104a71d7`](https://github.com/darioegb/loica-ui/commit/8306a6ec7974d7221e58e3c2d55cc1bc104a71d7) Thanks [@darioegb](https://github.com/darioegb)! - The arrow keys follow the direction of the text. In right-to-left text (`dir="rtl"` or the CSS `direction`), the left arrow goes to the next tab, dot, box or day and opens a `Tree` branch, and the right arrow goes the other way, in `Tabs`, `Tree`, the `Carousel` dots, `PinInput` and the calendar of the `DatePicker`. The arrows of the `Paginator`, the `Carousel`, the `Tree` and the calendar are mirrored, and the days of the calendar use logical margins.

## 1.3.0

### Minor Changes

- [#450](https://github.com/darioegb/loica-ui/pull/450) [`f4bb0d89c300d5e301a9d92eed0a420d9b063559`](https://github.com/darioegb/loica-ui/commit/f4bb0d89c300d5e301a9d92eed0a420d9b063559) Thanks [@darioegb](https://github.com/darioegb)! - New `CommandPalette`, `CommandPaletteGroup` and `CommandPaletteItem`: a dialog to search and run commands, the one that opens with `Ctrl` + `K`. It is a `Modal` with a search box and a list: the items that match are left as the user types (ignoring case and accents, with `keywords` for other words), the arrow keys move between them, `Enter` picks one and runs its `onSelect`, and an item can show its `shortcut`. Open it with `open` and `onOpenChange`, and give it `backdropClassName` for the layer behind it when it is unstyled; the library doesn't listen to the shortcut, so the app binds the keys it wants. `filter`, `query` and `onQueryChange` take the search over for results that you filter yourself. Its texts come from the new `commandPalette` key of the `LocaleProvider`.

- [#448](https://github.com/darioegb/loica-ui/pull/448) [`9f7470d89f6e421a55b4eec34858438c4e70ad9e`](https://github.com/darioegb/loica-ui/commit/9f7470d89f6e421a55b4eec34858438c4e70ad9e) Thanks [@darioegb](https://github.com/darioegb)! - New `SegmentedControl` and `SegmentedControlItem`: a short list of options side by side, of which one is selected ("Day / Week / Month", the alignment of a text). It is a `radiogroup` of native radios, so it is one tab stop, the arrow keys move the selection and follow the direction of the page, and a form submits its `name` and value. Pass the `options`, or write a `SegmentedControlItem` for each one to put anything in a segment; it has the `solid` and `outline` variants, `unstyled`, `size`, `colorScheme` and `orientation`.

- [#449](https://github.com/darioegb/loica-ui/pull/449) [`d7face8bed2585def130cc78496ac1a41707d7d8`](https://github.com/darioegb/loica-ui/commit/d7face8bed2585def130cc78496ac1a41707d7d8) Thanks [@darioegb](https://github.com/darioegb)! - New `Timeline` and `TimelineItem`: a vertical list of events in order, each with a marker joined to the next one by a line, for the activity of a project or the steps of an order. It is a native `ol`, and each `TimelineItem` takes a `title`, a `time` (with a `dateTime` for the `<time>` element), an `icon`, a `colorScheme` and its content as `children`. It is a server component, with the `subtle`, `solid`, `outline` and `unstyled` variants.

### Patch Changes

- [#446](https://github.com/darioegb/loica-ui/pull/446) [`4dec904f516144d13a09378116986c054b28da4a`](https://github.com/darioegb/loica-ui/commit/4dec904f516144d13a09378116986c054b28da4a) Thanks [@darioegb](https://github.com/darioegb)! - The first paint has the right color mode, before the page hydrates. With `defaultColorMode="system"` and a dark system, the root, the color scheme (native controls and scrollbars) and, with `applyToBody`, the page background are dark from the start, instead of light until the effects run; with `'dark'` the color scheme and the page background no longer wait for hydration either. The `ThemeProvider` writes a `<style>` next to its root for it, with no script.

## 1.2.0

### Minor Changes

- [#434](https://github.com/darioegb/loica-ui/pull/434) [`85824c8bac6f15e49adaaccc2a77d1d48a8d6c10`](https://github.com/darioegb/loica-ui/commit/85824c8bac6f15e49adaaccc2a77d1d48a8d6c10) Thanks [@darioegb](https://github.com/darioegb)! - New `DescriptionList`, `DescriptionTerm` and `DescriptionDetails`, on the native `dl`, `dt` and `dd`: the fields of a record or the facts of a project. `layout` puts each detail under its term (`stacked`) or beside it, with the terms in a column as wide as the longest one (`inline`), and `size` scales the text and the space. The terms are muted, the details have no margin, and `variant="unstyled"` drops the styles.

- [#433](https://github.com/darioegb/loica-ui/pull/433) [`85983d9f5940aec324d23270b8612af34cfb26f4`](https://github.com/darioegb/loica-ui/commit/85983d9f5940aec324d23270b8612af34cfb26f4) Thanks [@darioegb](https://github.com/darioegb)! - New `PageHeader` component: the title of a page (an `h1` by default, with `titleAs` to pick another level), an optional `description` under it and `actions` at its end, which go below the title on a narrow screen. It reuses `Heading` and `Text`, takes `variant="unstyled"` and renders a `header`, so put it inside a `main`.

- [#431](https://github.com/darioegb/loica-ui/pull/431) [`40dd984aed725df1038d420da4f5402d8e436fef`](https://github.com/darioegb/loica-ui/commit/40dd984aed725df1038d420da4f5402d8e436fef) Thanks [@darioegb](https://github.com/darioegb)! - New layout components. `Stack` lines its children up in a column or a row with the same `gap` (a key of the `spaces` of the theme), `align`, `justify` and `wrap`, and `stackBelow` turns a row into a column below a breakpoint, with static CSS and no style at runtime. `Container` keeps its content to a `size` of the `containers` of the theme, or `full`, centered and with a `gutter` on each side. Both take an `as` for the element and `variant="unstyled"`. They go in a new `layout` category. `containers` has two new widths, `5xl` (`64rem`) and `7xl` (`80rem`), for a page: `--loica-container-5xl` and `--loica-container-7xl`.

- [#435](https://github.com/darioegb/loica-ui/pull/435) [`e9f06cca2fcc6732bfeb0b98a527fcebc93cc548`](https://github.com/darioegb/loica-ui/commit/e9f06cca2fcc6732bfeb0b98a527fcebc93cc548) Thanks [@darioegb](https://github.com/darioegb)! - New `Stat` component: a metric of a dashboard, with its `label`, its `value`, a `change` with a `trend` (`up`, `down` or `neutral`) and a `helpText`. A number `value` is written with the locale (`formatOptions` are the options of `Intl.NumberFormat`), the trend gets an arrow and a color and is also said in words to a screen reader, with the new `stat` texts of the `LocaleProvider` (`up`, `down`, `neutral`), and `colorScheme` sets another color for when up is not good news. It is not a card: put it in a `Card`.

- [#430](https://github.com/darioegb/loica-ui/pull/430) [`ed14cb8a698704f622b58e225cf2857e572386e2`](https://github.com/darioegb/loica-ui/commit/ed14cb8a698704f622b58e225cf2857e572386e2) Thanks [@darioegb](https://github.com/darioegb)! - `Text` and `Heading` take a `weight` (`normal`, `medium`, `semibold` or `bold`, from the theme), and `size="inherit"` makes them take their font size from the element around them, so a title inside a component with its own size scales with it. `Text` can also be a `dd`, a `dt` or an `li`, so a definition list needs no wrapper.

- [#436](https://github.com/darioegb/loica-ui/pull/436) [`9f5bc7c939c49b43662132133b5b37c197b4c9a8`](https://github.com/darioegb/loica-ui/commit/9f5bc7c939c49b43662132133b5b37c197b4c9a8) Thanks [@darioegb](https://github.com/darioegb)! - New `useConfirm` and `ConfirmProvider`: `if (await confirm({ title: 'Delete project?', colorScheme: 'error' })) { ... }` opens a confirmation dialog and resolves to `true` or `false`. The provider renders it as a `Modal` with `role="alertdialog"`, one at a time, with the focus on Cancel and back where it was when it closes. The texts of the buttons come from the new `confirm` key of the `LocaleProvider` (`cancel`, `confirm`), and each call can set its own. `ModalContent` now accepts a `role`.

## 1.1.1

### Patch Changes

- [#428](https://github.com/darioegb/loica-ui/pull/428) [`17fa873ce1f4468277a509b00a1071969d60bf9e`](https://github.com/darioegb/loica-ui/commit/17fa873ce1f4468277a509b00a1071969d60bf9e) Thanks [@darioegb](https://github.com/darioegb)! - Fix three things that only worked after the page loaded:

  - A `Select` with `options` now has its chosen option (label and icon) in the HTML the server renders, instead of an empty value until it hydrates. An option written as a child still registers after mount.
  - An overlay (`Select`, `Modal`, `Popover`, `Tooltip`, `Drawer`, `Toast`) no longer throws `document is not defined` when it is rendered on the server without a `ThemeProvider`.
  - `SidebarToggle` no longer renders `aria-expanded="true"` on the server, where the width of the screen is not known; it sets it when the page loads.

## 1.1.0

### Minor Changes

- [#397](https://github.com/darioegb/loica-ui/pull/397) [`17c419c122f9fc4322701934dba213ea02b98d34`](https://github.com/darioegb/loica-ui/commit/17c419c122f9fc4322701934dba213ea02b98d34) Thanks [@darioegb](https://github.com/darioegb)! - The search of `Select`, the text filter of `Table`, and the typeahead of `Select`, `DropdownMenu` and `Tree` ignore accents as well as case, so `cafe` finds `Café` and `a` jumps to `Árbol`. They fold the case with the `locale` of the `LocaleProvider`, so in Turkish `I` matches `ı` and `İ` matches `i`. They only find more than before.

- [#403](https://github.com/darioegb/loica-ui/pull/403) [`84e6ee50aec1eff48d62cf60c154b4ca5e062f74`](https://github.com/darioegb/loica-ui/commit/84e6ee50aec1eff48d62cf60c154b4ca5e062f74) Thanks [@darioegb](https://github.com/darioegb)! - New `Code`, `Kbd` and `Link` components, and the `typography.fontFamilyMono` token (`--loica-font-family-mono`). `Code` and `Kbd` are an inline `<code>` and `<kbd>` that scale with the text around them, with the variants `subtle` and `outline`, a `colorScheme`, a `size` (without it they take the size of the text) and a `label`, so they can close on themselves. `Link` is an `<a>` that inherits the size and the weight of its text, underlined by default, with the variants `underline` and `hover`, a `colorScheme`, a `size`, a `label`, `disabled` (no `href`, `aria-disabled`, and the click ignored) and `external` (a new tab with `rel="noopener noreferrer"` and a text for screen readers, from the new `link.external` key of the `LocaleProvider`). `Link` renders the link of the `LinkProvider`, so it navigates with your router, and stays a plain `<a>` when it is disabled or leaves the app.

- [#401](https://github.com/darioegb/loica-ui/pull/401) [`438b592497d603ec10c622532eb5cd80a8b49f3e`](https://github.com/darioegb/loica-ui/commit/438b592497d603ec10c622532eb5cd80a8b49f3e) Thanks [@darioegb](https://github.com/darioegb)! - `DatePicker` takes `weekStartsOn`, the first day of the week of its calendar: a day from `0` (Sunday) to `6` (Saturday), or `'locale'` to take it from the `locale` (Sunday in `en-US`, Monday in `es`, Saturday in `ar-EG`). Without it the week still starts on Monday, whatever the `locale`, so no calendar changes. `Home` and `End` go to the first and the last day of that week. `getDaysOfWeekByLanguage` takes the same day as a second argument, and the types `WeekDay` and `WeekStartsOn` are exported. In a browser that can't tell the first day of a locale (no `Intl.Locale` week info) `'locale'` falls back to a table by region.

- [#392](https://github.com/darioegb/loica-ui/pull/392) [`d364bfdb9f696925120b218a7f9b50d5b4596842`](https://github.com/darioegb/loica-ui/commit/d364bfdb9f696925120b218a7f9b50d5b4596842) Thanks [@darioegb](https://github.com/darioegb)! - `EmptyState` takes `titleAs="h1"`, so a page made with it, such as a 404, can have its main heading. `TableEmpty` takes it too.

- [#398](https://github.com/darioegb/loica-ui/pull/398) [`7e5a9ce9db51b7993ffa6aa01ed449802649d7fa`](https://github.com/darioegb/loica-ui/commit/7e5a9ce9db51b7993ffa6aa01ed449802649d7fa) Thanks [@darioegb](https://github.com/darioegb)! - New `LinkProvider`, which takes the link component of your router once (the `Link` of Next.js, or one that wraps the link of React Router) and makes `SidebarItem`, `NavbarItem`, `NavbarBrand` and `BreadcrumbLink` render it instead of the `<a>`, so the page is prefetched and navigates without a reload. A disabled item stays a plain `<a>` without `href`, and a link that leaves the app (an absolute URL, `mailto:`, `tel:`, a `//host` URL, or a `target` other than `_self`) stays a plain `<a>` too, so the router never gets it.

  `Button` takes `href`, `target` and `rel`: with `href` it renders an `<a>`, or the link of the provider, with the look of the button. While it is `disabled` or `loading` it has no `href`, is announced as disabled and ignores its clicks. Its `ref` and event handlers belong to that anchor, although their types say `HTMLButtonElement`; the types would have to change to say so, which is a break left for 2.0.

- [#405](https://github.com/darioegb/loica-ui/pull/405) [`36294339c75898b6e32641b4c6ea893b472cb6e6`](https://github.com/darioegb/loica-ui/commit/36294339c75898b6e32641b4c6ea893b472cb6e6) Thanks [@darioegb](https://github.com/darioegb)! - The default texts that write a number use the `locale` of the `LocaleProvider`: the names of the stars and the read only value of `Rating`, the counter and the characters left of `Textarea`, the `+2` of `Select` and the `2 more` of `AvatarGroup`, the slides and dots of `Carousel`, and the cells of `PinInput`. They write the digits and the thousands separator of the locale, so with `ar-EG`, `fa` or `bn` they show their own digits, a rating of `3.5` is `3,5` in `de`, and a counter of 1200 characters is `1,200` in `en`: whole numbers under a thousand in a locale with Latin digits are the same as before. A text of your own in `messages` still wins.

  The size of a file in `FileUpload` is written with `Intl`, with the unit and the spacing of the locale: `1.5 kB` instead of `1.5 KB` in `en`, `512 byte` instead of `512 B`, `1,5 ko` in `fr`. The number is still the size over 1024.

- [#400](https://github.com/darioegb/loica-ui/pull/400) [`c27cab46154085797cc32cd34559e0e06f93af19`](https://github.com/darioegb/loica-ui/commit/c27cab46154085797cc32cd34559e0e06f93af19) Thanks [@darioegb](https://github.com/darioegb)! - New `numberFormat(locale, options)`, to spread on a `NumberInput` for thousands separators, a currency, a percentage or a unit: `<NumberInput {...numberFormat('es', { currency: 'EUR', style: 'currency' })} />`. It takes the options of `Intl.NumberFormat` and gives a `format` and the `parse` that reads it back, so what the field shows can be typed again, with the separators and the symbols of the locale (`1.234,5` in `de`). The text of a `NumberInput` without it, and the number that goes to `onValueChange` and to a form, do not change. An option it can't read back, such as `notation: 'compact'`, throws a `RangeError`.

### Patch Changes

- [#393](https://github.com/darioegb/loica-ui/pull/393) [`c0ceb695eaff9c1bc4b0bf601d6e2ac8ff3bfb3c`](https://github.com/darioegb/loica-ui/commit/c0ceb695eaff9c1bc4b0bf601d6e2ac8ff3bfb3c) Thanks [@darioegb](https://github.com/darioegb)! - `Input`, `Textarea`, `DatePicker` and `TimePicker` no longer collapse inside a `Table`. In a table that had to share its width among many columns, a field could shrink to 34px, because its minimum width was a percentage of a cell that the table sizes from its content. Now a field in a cell keeps at least `8rem`; set `--table-field-min-width` on the `Table` to change that floor. Outside a table nothing changes.

- [#399](https://github.com/darioegb/loica-ui/pull/399) [`bf95d9bef212a46556fa7ad0d2e5b29f006eee9e`](https://github.com/darioegb/loica-ui/commit/bf95d9bef212a46556fa7ad0d2e5b29f006eee9e) Thanks [@darioegb](https://github.com/darioegb)! - `Table` sorts text with the `locale` of the `LocaleProvider`, and not with the language of the browser, so the order of a table no longer changes from one visitor to another. `ProgressBar` writes its default percentage with `Intl`: the same `50%` in `en`, and `50 %` in `de` and `fr`. `Avatar` capitalizes its initials with the locale, so in Turkish `ilker` gives `İ` and not `I`.

## 1.0.3

### Patch Changes

- [#382](https://github.com/darioegb/loica-ui/pull/382) [`1596ecf4cd770393ff17632bdc269b750326b75d`](https://github.com/darioegb/loica-ui/commit/1596ecf4cd770393ff17632bdc269b750326b75d) Thanks [@darioegb](https://github.com/darioegb)! - `Field` no longer repeats its own class in the `class` attribute (`_field _vertical _field`). The class of its orientation already carries the base one, so nothing changes in how it looks.

## 1.0.2

### Patch Changes

- [#370](https://github.com/darioegb/loica-ui/pull/370) [`ceab34133906d0d2bc5a81da109e53d8dd1d5dbe`](https://github.com/darioegb/loica-ui/commit/ceab34133906d0d2bc5a81da109e53d8dd1d5dbe) Thanks [@darioegb](https://github.com/darioegb)! - `NumberInput` shows its number with Latin digits in every locale. With a locale that writes other digits, such as `ar-EG`, `fa` or `bn`, it showed `١٫٥`, which the field could not read back, so the number could not be edited once shown. The decimal separator still follows the locale.

## 1.0.1

### Patch Changes

- [#365](https://github.com/darioegb/loica-ui/pull/365) [`4f26c81e1f13901820de3e2e5859f9a35faf3aae`](https://github.com/darioegb/loica-ui/commit/4f26c81e1f13901820de3e2e5859f9a35faf3aae) Thanks [@darioegb](https://github.com/darioegb)! - Publish the JavaScript bundles unminified (consumer bundlers already minify them) and remove the redundant `xmlns` attribute from the DatePicker navigation icons, so the package no longer triggers Socket's "Minified code" and "URL strings" alerts.

## 1.0.0

### Major Changes

- [#349](https://github.com/darioegb/loica-ui/pull/349) [`f713035dc7b774e52d0d04e2c4d0b0c38f049354`](https://github.com/darioegb/loica-ui/commit/f713035dc7b774e52d0d04e2c4d0b0c38f049354) Thanks [@darioegb](https://github.com/darioegb)! - Loica UI React 1.0, the first stable release. The API is the one of 0.66.0, with nothing removed or renamed: from here on it follows semver, and a breaking change only arrives in a major version. [Public API](https://darioegb.github.io/loica-ui/?path=/docs/guides-public-api--docs) says what that covers: the components and parts with their props, the hooks and utilities, the shape of the theme, the `--loica-*` variables, the `data-loica-*` and state attributes of the parts, the stylesheets and the cascade layer `loica`. Coming from a 0.x version or from `plume-ui-react`? See the [upgrading guide](https://darioegb.github.io/loica-ui/?path=/docs/guides-upgrading-to-1-0--docs).

## 0.66.0

### Minor Changes

- [#350](https://github.com/darioegb/loica-ui/pull/350) [`6fd43ec8799f92cdf62fe16dd43331db62f8acbb`](https://github.com/darioegb/loica-ui/commit/6fd43ec8799f92cdf62fe16dd43331db62f8acbb) Thanks [@darioegb](https://github.com/darioegb)! - `Paginator`, `FileUpload` and `NumberInput` write their numbers with the `locale` of the `LocaleProvider`, or with their own new `locale` prop, as the `DatePicker` does, and fall back to `en`. The summary of the `Paginator` has the thousands separator (`1,234–1,250 of 12,345` instead of `1234–1250 of 12345`), and the size of a file has the decimal separator of the locale (`1,5 KB` in `es`). The `NumberInput` shows its number with the decimal separator of the locale (`1,5` in `es`, with no thousands separator, and the same text as before in `en`); the number that goes to `onValueChange` and to a form is the same. A `summary` or a `fileSize` text of your own, and a `format` of the `NumberInput`, still win.

## 0.65.0

### Minor Changes

- [#339](https://github.com/darioegb/loica-ui/pull/339) [`39df8fb6d23e60225204fdea8f79dab7c024a849`](https://github.com/darioegb/loica-ui/commit/39df8fb6d23e60225204fdea8f79dab7c024a849) Thanks [@darioegb](https://github.com/darioegb)! - The library is now `@loica-ui/react`, and everything that carried the name `plume` carries `loica`: the package and its stylesheets (`@loica-ui/react/styles.css`, `@loica-ui/react/tokens.css`, `@loica-ui/react/css/*`), the `--loica-*` variables, the `data-loica-*` attributes (and `data-loica-color-mode`), the cascade layer `loica`, the `loica-root` class of the `ThemeProvider`, and the types `LoicaMessages` and `LoicaLocale`. Nothing else changes: the components, their props and their look are the same. `plume-ui-react` stays on npm as deprecated and gets no more releases. See _The library is now `@loica-ui/react`_ in the upgrading guide for the list of equivalences.

Up to 0.64.2 this package was published as `plume-ui-react`. The entries below keep the names of that time: where they say `plume`, read `loica`.

## 0.64.2

### Patch Changes

- [#332](https://github.com/darioegb/plume-ui-react/pull/332) [`4a7b4775a72f5a981ba87790a38bf7a06356d70c`](https://github.com/darioegb/plume-ui-react/commit/4a7b4775a72f5a981ba87790a38bf7a06356d70c) Thanks [@darioegb](https://github.com/darioegb)! - Several `ThemeProvider`s with `applyToBody` no longer leave the page themed wrong. Each one used to save what it found on the page and put it back on unmount, so with two of them, or after one unmounted before the other, the page kept the `color-scheme`, the background and the text color of a provider that was gone. The providers are now kept in a list: the last one that mounted themes the page, and the page goes back to how it was when none is left.

## 0.64.1

### Patch Changes

- [#326](https://github.com/darioegb/plume-ui-react/pull/326) [`dbdffd1f9fa11544f785797f464f00e4a69b5d9e`](https://github.com/darioegb/plume-ui-react/commit/dbdffd1f9fa11544f785797f464f00e4a69b5d9e) Thanks [@darioegb](https://github.com/darioegb)! - `Card` and `List` and their parts are server modules: they have no context and no `'use client'`, so a Server Component renders them with no JavaScript in the browser. The root styles its parts through their `data-plume-*` attributes, so the parts no longer carry a Plume class, and they no longer throw outside their root. `ListDivider` draws its line with CSS, without a `Divider` inside. The look doesn't change.

## 0.64.0

### Minor Changes

- [#323](https://github.com/darioegb/plume-ui-react/pull/323) [`edfbfbb05393a39994999bb71f1aa48e847845ed`](https://github.com/darioegb/plume-ui-react/commit/edfbfbb05393a39994999bb71f1aa48e847845ed) Thanks [@darioegb](https://github.com/darioegb)! - The simple case of a component can close on itself:

  - `Button`, `Badge` and `Chip` take their content as `label` too: `<Button label="Save" />`. `children` win when both are set.
  - `Alert` and `Card` take `title` and `description`, and build their `AlertTitle` and `AlertDescription`, or `CardHeader` and `CardBody`. `title` is no longer the native tooltip of their element.
  - `Select` takes its options as data with `options`, plus `placeholder`, `aria-label` and `aria-labelledby` for the trigger it draws. It keeps a `SelectTrigger` or a `SelectContent` you give it. The type of an option is `SelectOptionData`.

## 0.63.0

### Minor Changes

- [#320](https://github.com/darioegb/plume-ui-react/pull/320) [`848bcbe9888a35259cecc77d797973d61bba10dd`](https://github.com/darioegb/plume-ui-react/commit/848bcbe9888a35259cecc77d797973d61bba10dd) Thanks [@darioegb](https://github.com/darioegb)! - `Table`: the box that scrolls (`data-scrollable`) has an opaque background, the page's by default, so the contrast of the cells scrolled out of view can be measured. Set `--table-background` to match another surface.

### Patch Changes

- [#320](https://github.com/darioegb/plume-ui-react/pull/320) [`885becfa5791a6d997b2e27e5386a4191875aa48`](https://github.com/darioegb/plume-ui-react/commit/885becfa5791a6d997b2e27e5386a4191875aa48) Thanks [@darioegb](https://github.com/darioegb)! - `TimePicker`: the columns and options take the background of the panel, so the contrast of an option scrolled out of view can be measured by accessibility tools.

## 0.62.0

### Minor Changes

- [#317](https://github.com/darioegb/plume-ui-react/pull/317) [`46ee01e37b51529eb48dca3aec13983129852eea`](https://github.com/darioegb/plume-ui-react/commit/46ee01e37b51529eb48dca3aec13983129852eea) Thanks [@darioegb](https://github.com/darioegb)! - `DropdownGroup` gathers related items of a `DropdownMenu` with `role="group"`, named by its `DropdownLabel` or its `label`, so a screen reader announces the title when the focus enters it. The `DropdownTrigger` points to the open menu with `aria-controls`.

  A `Tree` with `selection="multiple"` selects ranges: <kbd>Shift</kbd> with the arrows, <kbd>Space</kbd> or a click, <kbd>Ctrl</kbd> <kbd>Shift</kbd> with <kbd>Home</kbd> or <kbd>End</kbd>, and <kbd>Ctrl</kbd> or <kbd>⌘</kbd> with <kbd>A</kbd> for every visible item.

  `CarouselPlayPause` can be written before the `CarouselSlides`, to be the first stop of the Tab order as the WAI-ARIA carousel pattern asks, and the Carousel still shows it under the slides. The examples do so.

### Patch Changes

- [#317](https://github.com/darioegb/plume-ui-react/pull/317) [`bc737cd0a98670087ce2f68350ae27d43dac3279`](https://github.com/darioegb/plume-ui-react/commit/bc737cd0a98670087ce2f68350ae27d43dac3279) Thanks [@darioegb](https://github.com/darioegb)! - Keyboard focus no longer drops to the page when a `Select` chip is removed or the value is cleared, or when the arrow
  keys scroll a `Carousel` with focus on a slide. An unstyled `Paginator` in a container sized to its content keeps all
  its pages instead of dropping them one by one. The `filled` `Select` and `NumberInput` darken on hover like the other
  filled fields.

## 0.61.0

### Minor Changes

- [#312](https://github.com/darioegb/plume-ui-react/pull/312) [`a239fc622a413eff0ac7071a013a13e552ab5e64`](https://github.com/darioegb/plume-ui-react/commit/a239fc622a413eff0ac7071a013a13e552ab5e64) Thanks [@darioegb](https://github.com/darioegb)! - The palette of the default theme has the six colors the components use, `primary`, `secondary`, `info`, `success`, `warning` and `error`: `brown`, `pink`, `purple`, `teal` and `yellow` are removed, and the guide **Upgrading to 1.0** has their shades to add them back to a theme. The shades of a color are no longer CSS variables (`--plume-color-primary-500`): the components read the colors the theme works out from them (`--plume-color-<scheme>-solid`, `-text`, `-tint`...), so `colorVar`, `ColorShade` and `Shade` are removed, and the `colorScheme` of the `Loader` takes a scheme, like every other component, and gives it its `text` color. The new `schemeVar('primary', 'solid')` gives the variable of one of those colors, and the `SchemeToken` type lists them.

  The scales of the theme keep only the values the components read, so `styles.css` and `tokens.css` declare 184 variables instead of 402. Removed: the spaces `0`, `0.5`, `2.5`, `7`, `9`, `11`, `13` and `24` to `96`, the radii `0`, `1` and `5`, the shadows `none`, `sm` and `2xl`, the containers `xl`, `2xl` and `4xl` to `7xl`, the font size `5xl`, the weights `thin`, `extralight`, `light`, `extrabold` and `black`, the line heights `relaxed` and `loose`, and `typography.fontFamilyMono`. The guide **Upgrading to 1.0** has their values.

## 0.60.0

### Minor Changes

- [#309](https://github.com/darioegb/plume-ui-react/pull/309) [`3d45e89632f421149b6c3677ef9c63201e3e7e38`](https://github.com/darioegb/plume-ui-react/commit/3d45e89632f421149b6c3677ef9c63201e3e7e38) Thanks [@darioegb](https://github.com/darioegb)! - The `Alert` is made of parts again: `AlertIcon`, `AlertContent`, `AlertAction` and `AlertDismiss` are back next to `AlertTitle` and `AlertDescription`, each with its own `className`, `style` and `ref`. Given no parts it renders the same default composition, and `icon`, `action` and `dismissible` fill it as before.

### Patch Changes

- [#309](https://github.com/darioegb/plume-ui-react/pull/309) [`3d45e89632f421149b6c3677ef9c63201e3e7e38`](https://github.com/darioegb/plume-ui-react/commit/3d45e89632f421149b6c3677ef9c63201e3e7e38) Thanks [@darioegb](https://github.com/darioegb)! - The filled part of the `Slider` follows the thumb while it is dragged, with no delay. The cells of the `PinInput` get a hover border, like the `Input`. The selected dot of the `Carousel` keeps its size and only changes color, as the selected bar does.

## 0.59.0

### Minor Changes

- [#306](https://github.com/darioegb/plume-ui-react/pull/306) [`a8c09c07f7494c580d6a0c043c226807586a89a4`](https://github.com/darioegb/plume-ui-react/commit/a8c09c07f7494c580d6a0c043c226807586a89a4) Thanks [@darioegb](https://github.com/darioegb)! - The `TimePicker` gets a `TimePickerField` part, the native input of the `TimePickerInput`, that takes the place of the `InputField` its compositions used. `DatePickerTrigger` and `TimePickerTrigger` take a `position` (`before` or `after` the field, `after` by default), because they draw their own slot now that the `Input` has no `InputElement`.

## 0.58.0

### Minor Changes

- [#303](https://github.com/darioegb/plume-ui-react/pull/303) [`fa244acad9410a8b9bad19b6aa0b020586bd6411`](https://github.com/darioegb/plume-ui-react/commit/fa244acad9410a8b9bad19b6aa0b020586bd6411) Thanks [@darioegb](https://github.com/darioegb)! - `DatePicker` and `TimePicker` take an `icon` prop for the button that opens the calendar or the panel. It replaces the icon that the exported `DatePickerTrigger` and `TimePickerTrigger` parts used to take as `children`, which are no longer exported because the field of the pickers is an `Input`. The button keeps its name, which comes from the `datePicker.openCalendar` and `timePicker.openTimePicker` texts of the `LocaleProvider`.

- [#300](https://github.com/darioegb/plume-ui-react/pull/300) [`b7bece59e7d20f897a692fdab313c55d141b6624`](https://github.com/darioegb/plume-ui-react/commit/b7bece59e7d20f897a692fdab313c55d141b6624) Thanks [@darioegb](https://github.com/darioegb)! - `PinInput`, `Rating` and `Slider` are single components. `PinInputCell`, `PinInputHidden`, `RatingItem`, `RatingEmpty`, `RatingFilled`, `RatingRadio`, `RatingValueText`, `SliderBody`, `SliderTrack`, `SliderRange`, `SliderThumb`, `SliderMarks`, `SliderMarkItem` and `SliderMarkLabel` are removed, and the three take no `children`. The boxes come from `length` and `name`, the stars from `icon` and `emptyIcon`, and the track, the marks and the thumbs from `marks` and the value. Each inner element carries a `data-plume-<component>-<element>` attribute, so it can be styled from the parent. They take all the native attributes of their element, and the names of the boxes, the stars and the thumbs of a range come from the `pinInput`, `rating` and `slider` texts of the `LocaleProvider` only. A `Rating` can no longer render a function per star.

## 0.57.0

### Minor Changes

- [#297](https://github.com/darioegb/plume-ui-react/pull/297) [`4f390b99ca7255018a9c0f88d22e70e45835908a`](https://github.com/darioegb/plume-ui-react/commit/4f390b99ca7255018a9c0f88d22e70e45835908a) Thanks [@darioegb](https://github.com/darioegb)! - `Input`, `Textarea` and `NumberInput` are single components. `InputGroup`, `InputControl`, `InputAddon`, `InputElement`, `InputField`, `InputReveal`, `TextareaField`, `TextareaCount`, `TextareaStatus`, `NumberInputField`, `NumberInputDecrement`, `NumberInputIncrement` and `NumberInputHidden` are removed, and the three take no `children`. The addons, the elements, the reveal button, the counter and the steppers come from `addonBefore`, `addonAfter`, `elementBefore`, `elementAfter`, `revealable`, `showCount` and `steppers`. Each inner element carries a `data-plume-<component>-<element>` attribute, so it can be styled from the parent. They take all the native attributes of their element, and the names of the reveal and stepper buttons come from the `input` and `numberInput` texts of the `LocaleProvider` only. Because the field of the pickers is an `Input` now, `DatePickerInput` and `TimePickerInput` take no `children`, and `DatePickerField`, `DatePickerTrigger`, `DatePickerFormatHint`, `TimePickerTrigger` and `TimePickerFormatHint` are no longer exported.

## 0.56.0

### Minor Changes

- [#294](https://github.com/darioegb/plume-ui-react/pull/294) [`604ae45cafce853acfd8643e18fdb0543507851c`](https://github.com/darioegb/plume-ui-react/commit/604ae45cafce853acfd8643e18fdb0543507851c) Thanks [@darioegb](https://github.com/darioegb)! - `Chip`, `Avatar` and `Alert` draw their inner elements themselves, so `ChipIcon`, `ChipLabel`, `ChipRemove`, `AvatarImage`, `AvatarFallback`, `AvatarStatusDot`, `AlertIcon`, `AlertContent`, `AlertAction` and `AlertDismiss` are removed. The icon, the text and the remove button of a `Chip` come from `icon`, `children` and `onRemove`; the image, the fallback and the status dot of an `Avatar` from `src`, `fallback` and `status`; the icon, the action and the dismiss button of an `Alert` from `icon`, `action` and `dismissible`. `AlertTitle` and `AlertDescription` stay, to compose the content. Every inner element carries a `data-plume-<component>-<element>` attribute, so it can be styled from the parent, or by putting your own element in the prop that fills it. The `Avatar` takes no `children` (use `fallback`), the `children` of an `AvatarOverflow` are the text of the counter, and a `Chip` remove button is named by the `chip.remove` text of the `LocaleProvider` followed by the text of the chip. `Chip`, `Avatar` and `Alert` take all the native attributes of their element.

## 0.55.0

### Minor Changes

- [#291](https://github.com/darioegb/plume-ui-react/pull/291) [`fea3dcac3442f6d8bb23d69c2d751affc4e424af`](https://github.com/darioegb/plume-ui-react/commit/fea3dcac3442f6d8bb23d69c2d751affc4e424af) Thanks [@darioegb](https://github.com/darioegb)! - `Badge`, `Divider`, `Skeleton` and `EmptyState` are single components, and a Server Component can render them. `BadgeDot`, `DividerLabel`, `SkeletonLine`, `EmptyStateIcon`, `EmptyStateTitle`, `EmptyStateDescription` and `EmptyStateAction` are removed. The dot of a `Badge` comes with `dot`, the label of a `Divider` is its `children`, the lines of a `Skeleton` come with `lines` (they are all the same height and the last one is shorter), and the `EmptyState` is made with `icon`, `title`, `description` and `action`. Its `children` no longer replace the parts: they go between the description and the action. Every inner element carries a `data-plume-<component>-<element>` attribute, so it can be styled from the parent, or by putting your own element in the prop that fills it. `Badge`, `Divider`, `Skeleton` and `EmptyState` take all the native attributes of their element.

## 0.54.0

### Minor Changes

- [#288](https://github.com/darioegb/plume-ui-react/pull/288) [`a1b120fb1cc8662e38096a3cedfe332bfd883e54`](https://github.com/darioegb/plume-ui-react/commit/a1b120fb1cc8662e38096a3cedfe332bfd883e54) Thanks [@darioegb](https://github.com/darioegb)! - `Chip` no longer takes `labels`. The start of the name of its remove button comes from the `chip` text of the `LocaleProvider`, and a single button takes a `label` on `ChipRemove`. With this no component takes a `labels` prop. `ChipLabels` is still exported to type the messages.

## 0.53.0

### Minor Changes

- [#285](https://github.com/darioegb/plume-ui-react/pull/285) [`da7e139f03b63c6f7175e2456a65b7a7f45a5c97`](https://github.com/darioegb/plume-ui-react/commit/da7e139f03b63c6f7175e2456a65b7a7f45a5c97) Thanks [@darioegb](https://github.com/darioegb)! - `Select`, `FileUpload`, `DatePicker`, `TimePicker`, `Avatar`, `AvatarGroup` and `ToastProvider` no longer take `labels`. Their texts come from the `LocaleProvider` (`select`, `fileUpload`, `datePicker`, `timePicker`, `avatar`, `avatarGroup` and `toast`), and a change for one section is a nested `LocaleProvider`. A single text can still be set on the part that shows it, such as `label` on `SelectClear` and `FileUploadRemove`. `AvatarGroup` no longer passes the texts of the status down to its avatars: set them under the `avatar` key. The types `SelectLabels`, `FileUploadLabels`, `DatePickerLabels`, `TimePickerLabels`, `AvatarLabels`, `AvatarGroupLabels` and `ToastLabels` are still exported to type the messages.

## 0.52.0

### Minor Changes

- [#283](https://github.com/darioegb/plume-ui-react/pull/283) [`c9054f96ee0a9573c31c8080ee1a6739b28d5020`](https://github.com/darioegb/plume-ui-react/commit/c9054f96ee0a9573c31c8080ee1a6739b28d5020) Thanks [@darioegb](https://github.com/darioegb)! - `Breadcrumb`, `Carousel`, `Paginator` and `Stepper` no longer take `labels`. Their texts come from the `LocaleProvider` (`breadcrumb`, `carousel`, `paginator` and `stepper`), and a change for one section is a nested `LocaleProvider`. A single text can still be set on the part that shows it: `label` on `CarouselPrev`, `CarouselNext`, and `aria-label` on `CarouselDots`, `CarouselSlide`, `PaginatorPage` and the edge buttons. The types `BreadcrumbLabels`, `CarouselLabels`, `PaginatorLabels` and `StepperLabels` are still exported to type the messages.

## 0.51.0

### Minor Changes

- [#280](https://github.com/darioegb/plume-ui-react/pull/280) [`9d1aff560a0f8fc104691cac241c1b2b9747fd70`](https://github.com/darioegb/plume-ui-react/commit/9d1aff560a0f8fc104691cac241c1b2b9747fd70) Thanks [@darioegb](https://github.com/darioegb)! - `Input`, `Textarea`, `NumberInput`, `PinInput`, `Rating` and `Slider` no longer take `labels`. Their texts come from the `LocaleProvider` (`input`, `textarea`, `numberInput`, `pinInput`, `rating` and `slider`), and a change for one section is a nested `LocaleProvider`. A single text can still be set on the part that shows it: `aria-label` on `InputReveal`, `PinInputCell` and `RatingRadio`, and `label` on `NumberInputDecrement` and `NumberInputIncrement`. The types `InputLabels`, `TextareaLabels`, `NumberInputLabels`, `PinInputLabels`, `RatingLabels` and `SliderLabels` are still exported to type the messages.

## 0.50.0

### Minor Changes

- [#277](https://github.com/darioegb/plume-ui-react/pull/277) [`365bc17b97532e49be9c32c24c89817daba6a465`](https://github.com/darioegb/plume-ui-react/commit/365bc17b97532e49be9c32c24c89817daba6a465) Thanks [@darioegb](https://github.com/darioegb)! - One text names every close button. The `close` key of the `LocaleProvider` replaces `overlayClose`, `alert.dismiss` and `toast.dismiss`, so it names the close button of a `Modal`, a `Drawer`, a `Popover`, an `Alert` and a `Toast`, and its default is `Close` instead of `Dismiss` and `Dismiss notification`. `Alert` no longer takes `labels`, and the type `AlertLabels` is removed. `ToastProvider` keeps `labels` for `region` only. An `AlertDismiss` or a `ToastDismiss` with text as `children` is now named by that text, as the close button of a modal already was. `AlertDismiss` and `ToastDismiss` still take `label`.

## 0.49.0

### Minor Changes

- [#273](https://github.com/darioegb/plume-ui-react/pull/273) [`9531f7223992ad32d1b997117de4387c9d1c2b28`](https://github.com/darioegb/plume-ui-react/commit/9531f7223992ad32d1b997117de4387c9d1c2b28) Thanks [@darioegb](https://github.com/darioegb)! - `LocaleProvider` can be nested. An inner provider merges its `messages` with the ones of the provider above it, per component, and inherits its `locale` unless it sets its own.

## 0.48.0

### Minor Changes

- [#272](https://github.com/darioegb/plume-ui-react/pull/272) [`158fd61f1780fff8e3d82a0f42d1126f43c125bf`](https://github.com/darioegb/plume-ui-react/commit/158fd61f1780fff8e3d82a0f42d1126f43c125bf) Thanks [@darioegb](https://github.com/darioegb)! - `Button` is a single component. Its content is its `children`, and it takes every attribute of a `<button>` (`form`, `name`, `value`, `autoFocus`, `onPointerDown`...). `label`, `labels`, `busy` and `busyText` are replaced by `children`, `loading` and `loadingText`, `data-busy` is `data-loading`, and the parts `ButtonIcon`, `ButtonLabel` and `ButtonSpinner` and the type `ButtonLabels` are removed: the icons go in `iconLeft` and `iconRight`.

  `Spinner` is replaced by `Loader`, with the variants `spinner` (the default), `dots` and `bars`, and every attribute of an `<output>`. `dashed`, `dotted`, `double`, `thickness` and `speed` are removed, and without `colorScheme` it takes the color of the text around it. Its name comes from `label` or from the new `loader` key of the `LocaleProvider`, which replaces the keys `button`, `spinner` and `table`. The `Table` no longer takes `labels`, and the type `TableLabels` is removed: `TableLoading` still takes `label`.

## 0.47.0

### Minor Changes

- [#260](https://github.com/darioegb/plume-ui-react/pull/260) [`af7428d64ea2bab82dcaa08f2b2431fcf5e13bb1`](https://github.com/darioegb/plume-ui-react/commit/af7428d64ea2bab82dcaa08f2b2431fcf5e13bb1) Thanks [@darioegb](https://github.com/darioegb)! - `AlertDismiss` is built on `OverlayClose`. **Breaking:** it takes `label` instead of `aria-label` (it defaults to `labels.dismiss`), an element given as `children` becomes the button instead of being placed inside it, and its `ref` is an `HTMLElement`. The `Colors` story of the `Alert` shows every status in the default variant, and `Variants` includes `unstyled`.

- [#260](https://github.com/darioegb/plume-ui-react/pull/260) [`6617449447c040ce968abe9ea825c45155b28ed2`](https://github.com/darioegb/plume-ui-react/commit/6617449447c040ce968abe9ea825c45155b28ed2) Thanks [@darioegb](https://github.com/darioegb)! - `ChipRemove` is built on `OverlayClose`. **Breaking:** it takes `label` instead of `aria-label` (without it the name is still `Remove` followed by the text of the Chip, or `labels.remove`), an element given as `children` becomes the button instead of being placed inside it, and its `ref` is an `HTMLElement`. `ChipOwnProps` is exported. The `Colors` story of the `Chip` shows every color of the theme in the default variant.

- [#260](https://github.com/darioegb/plume-ui-react/pull/260) [`8f92d9243c633d66f6f0e27f5e46dc99d4ca7779`](https://github.com/darioegb/plume-ui-react/commit/8f92d9243c633d66f6f0e27f5e46dc99d4ca7779) Thanks [@darioegb](https://github.com/darioegb)! - `FileUploadRemove` is built on `OverlayClose`. **Breaking:** it takes `label` instead of `aria-label` (it defaults to `labels.remove(file)`), an element given as `children` becomes the button instead of being placed inside it, and its `ref` is an `HTMLElement`. The context of the `FileUpload` is no longer rebuilt on every render.

- [#260](https://github.com/darioegb/plume-ui-react/pull/260) [`3f75670018ce158f495490af7dac0b7871fecd45`](https://github.com/darioegb/plume-ui-react/commit/3f75670018ce158f495490af7dac0b7871fecd45) Thanks [@darioegb](https://github.com/darioegb)! - `PaginatorPageSize` takes `children`: the parts of the `Select` (`SelectTrigger`, `SelectContent`, `SelectOption`) replace the default trigger and list, so the select can be composed and styled. It carries `data-disabled` when the `Paginator` is disabled.

- [#260](https://github.com/darioegb/plume-ui-react/pull/260) [`a1b02fa4adb81207049b5069549f3c7908fc7336`](https://github.com/darioegb/plume-ui-react/commit/a1b02fa4adb81207049b5069549f3c7908fc7336) Thanks [@darioegb](https://github.com/darioegb)! - `Badge`, `Icon`, `List` and `Card` follow the parts model. Every element they render carries a `data-plume-*` attribute (`data-plume-badge`, `data-plume-icon`, `data-plume-list-item-button`, `data-plume-card-header`...), and with `variant="unstyled"` the root and every part drop all their Plume classes, keeping the structure through zero-specificity rules. `Icon` has a `variant` (`default` or `unstyled`). `Badge` has a `BadgeDot` part, and `dot` now also renders the dot with `variant="unstyled"` instead of ignoring it. `ListItemText` has `ListItemTextPrimary` and `ListItemTextSecondary` parts, which it renders for `primary` and `secondary` and which you can place yourself as its children. `ListItemButton` exposes `data-selected` and `data-disabled`. The parts of `Badge`, `List` and `Card` throw when rendered outside their root, and these components are now client modules. `ListDivider` with the `unstyled` variant is an empty `<li>` for your own classes. The `Icon` glyph and label wrappers no longer have the `glyph` and `label` classes: target `[data-plume-icon-glyph]` and `[data-plume-icon-label]`.

- [#260](https://github.com/darioegb/plume-ui-react/pull/260) [`e1fed9d731cf29ce9d3037b0c6ed40ec2f84cc41`](https://github.com/darioegb/plume-ui-react/commit/e1fed9d731cf29ce9d3037b0c6ed40ec2f84cc41) Thanks [@darioegb](https://github.com/darioegb)! - The parts of the `Sidebar` (`SidebarBackdrop`, `SidebarContent`, `SidebarItem`, `SidebarItemIcon` and `SidebarItemLabel`) throw `must be used within a <Sidebar>` when they are rendered outside it, instead of silently using the styled defaults. The toggle is no longer read from a ref while rendering, so the focus returns to it when the panel closes even if it mounts later.

- [#260](https://github.com/darioegb/plume-ui-react/pull/260) [`88dfc91d388a3f4134d3c0e01e57ce9a3004852e`](https://github.com/darioegb/plume-ui-react/commit/88dfc91d388a3f4134d3c0e01e57ce9a3004852e) Thanks [@darioegb](https://github.com/darioegb)! - **Breaking:** `Spinner` takes `colorScheme` instead of `color`. The `Spinner` also carries `data-plume-spinner`, joins its classes with the `className` of the user and exports `SpinnerOwnProps` and `SpinnerVariant`. The `Colors` story shows every color of the theme and `Variants` includes `unstyled`.

- [#260](https://github.com/darioegb/plume-ui-react/pull/260) [`921f87b6be5c10b56d6a09819cd9adca8d150327`](https://github.com/darioegb/plume-ui-react/commit/921f87b6be5c10b56d6a09819cd9adca8d150327) Thanks [@darioegb](https://github.com/darioegb)! - `ToastDismiss` is built on `OverlayClose`. **Breaking:** it takes `label` instead of `aria-label` (it defaults to the `dismiss` label of the `ToastProvider`), an element given as `children` becomes the button instead of being placed inside it, and its `ref` is an `HTMLElement`. A `Toast` given `children` renders them as written, whether they are parts or not: before, children that were not parts were dropped for the default composition. The region of the `ToastProvider` takes no `style`, so nothing overrides its positioning: use `position`, or `className` with `variant="unstyled"`.

- [#260](https://github.com/darioegb/plume-ui-react/pull/260) [`68869e2cf145f2649ed4ba0f8acd373c336223d1`](https://github.com/darioegb/plume-ui-react/commit/68869e2cf145f2649ed4ba0f8acd373c336223d1) Thanks [@darioegb](https://github.com/darioegb)! - `Tooltip` forwards its `ref` to the bubble (the element with `role="tooltip"`) and takes `id`, `dir` and `lang`, together with the `className` and `style` it already had. The bubble carries `data-plume-tooltip` and `data-open`, and the element that triggers it gets `data-plume-tooltip-trigger` and `data-open` while the tooltip is open. An unstyled bubble keeps its `z-index`. `TooltipOwnProps` and `TooltipVariant` are exported.

### Patch Changes

- [#260](https://github.com/darioegb/plume-ui-react/pull/260) [`6264f71c496b6d5abe96237b9c052ea9b604d6cc`](https://github.com/darioegb/plume-ui-react/commit/6264f71c496b6d5abe96237b9c052ea9b604d6cc) Thanks [@darioegb](https://github.com/darioegb)! - The context of the `ProgressBar` is no longer rebuilt on every render, so its parts re-render only when a value they read changes.

## 0.46.0

### Minor Changes

- [#252](https://github.com/darioegb/plume-ui-react/pull/252) [`ba56af3c81a5d2a625439919b0d4013a2dfd1f20`](https://github.com/darioegb/plume-ui-react/commit/ba56af3c81a5d2a625439919b0d4013a2dfd1f20) Thanks [@darioegb](https://github.com/darioegb)! - `Tabs` follows the parts contract. It keeps its state like the other components: `defaultIndex` sets the tab it starts on, and `index` with `onIndexChange` controls it (with `index` set, a click only asks for the change; before, the Tabs also moved by themselves). `Tab`, `TabList`, `TabPanels` and `TabPanel` accept the native attributes they whitelist and `variant="unstyled"` leaves only your classes on all of them: the layout it needs (the row of the tabs, the vertical orientation, the alignment) is kept through zero-specificity rules on `data-plume-tabs-*`, `data-orientation` and `data-alignment`. A selected tab is styled through `data-active` (the `active` class is gone). `TabsVariant`, `TabsOrientation`, `TabsAlignment`, `TabsOwnProps`, `TabOwnProps` and `TabPanelOwnProps` are exported. A `Tab` or a `TabPanel` outside its list throws, instead of taking position 0.

### Patch Changes

- [#252](https://github.com/darioegb/plume-ui-react/pull/252) [`ebc58e1d08a6d74f4621109629cd201887abd12b`](https://github.com/darioegb/plume-ui-react/commit/ebc58e1d08a6d74f4621109629cd201887abd12b) Thanks [@darioegb](https://github.com/darioegb)! - `ModalHeader` (and `DrawerHeader`) renders a `Heading` with the look of `heading-5`, keeps the `as` prop for the level and carries `data-plume-modal-header`. It accepts `lang` and `title`.

- [#252](https://github.com/darioegb/plume-ui-react/pull/252) [`f0f92ac5a86cca22b928b893163545a89fbb0eb1`](https://github.com/darioegb/plume-ui-react/commit/f0f92ac5a86cca22b928b893163545a89fbb0eb1) Thanks [@darioegb](https://github.com/darioegb)! - The open menu of the `Navbar` joins the stack of layers, so <kbd>Esc</kbd> and a press outside close only the overlay that is on top: a `Modal` opened over the menu closes first and the menu stays.

## 0.45.0

### Minor Changes

- [#254](https://github.com/darioegb/plume-ui-react/pull/254) [`09c72dafb4fe27ef53d69830ed29a75bfdfb90b3`](https://github.com/darioegb/plume-ui-react/commit/09c72dafb4fe27ef53d69830ed29a75bfdfb90b3) Thanks [@darioegb](https://github.com/darioegb)! - `plume-ui-react/tailwind.css` is removed, so the package stays independent of any CSS framework. The same theme for Tailwind CSS v4 is in the Framework integration guide: copy it into a file of your app and import that file instead.

## 0.44.0

### Minor Changes

- [#251](https://github.com/darioegb/plume-ui-react/pull/251) [`3a1baa531fa43f8f1c1163d77e6be9518817acb4`](https://github.com/darioegb/plume-ui-react/commit/3a1baa531fa43f8f1c1163d77e6be9518817acb4) Thanks [@darioegb](https://github.com/darioegb)! - Dropdown follows the parts contract. **Breaking for CSS that targets the parts:** the attributes are renamed from `data-plume-menu*` to `data-plume-dropdown-*` (`data-plume-menu` → `data-plume-dropdown-menu`, `data-plume-menu-item` → `data-plume-dropdown-item`, `data-plume-menu-item-icon` / `-label` / `-shortcut` → `data-plume-dropdown-item-icon` / `-label` / `-shortcut`). `DropdownTrigger`, `DropdownLabel` and `DropdownSeparator` get `data-plume-dropdown-trigger`, `data-plume-dropdown-label` and `data-plume-dropdown-separator`, the trigger and the menu get `data-open` while it is open, and a disabled item gets `data-disabled`. `DropdownTrigger` takes `style`, and its `className` and `style` are now added to the element it wraps too, not only to the plain `<button>` it renders for text. `DropdownLabel` takes an `id`. `DropdownOwnProps`, `DropdownVariant`, `DropdownItemOwnProps` and `DropdownTriggerOwnProps` are exported.

- [#251](https://github.com/darioegb/plume-ui-react/pull/251) [`87441db03244e6e65f40ec21e022a7c826a9578d`](https://github.com/darioegb/plume-ui-react/commit/87441db03244e6e65f40ec21e022a7c826a9578d) Thanks [@darioegb](https://github.com/darioegb)! - `Field` is made of parts: `FieldLabel` (with `FieldRequiredIndicator` and `FieldOptionalText`), `FieldHelperText` and `FieldErrorText`. Without them it renders the same field as before; write them next to the control to reorder them, give one its own class or replace the marks of the label. It takes `variant="unstyled"`, the native `id`, `hidden` and `title`, and exposes `data-plume-field`, `data-invalid`, `data-disabled`, `data-required` and `data-orientation`. The label, the helper and the error texts use the `label` and `body-sm` text styles, so their line height is now the one of those styles.

- [#251](https://github.com/darioegb/plume-ui-react/pull/251) [`f66d962c72f33831db504aed722374583b0a5f9c`](https://github.com/darioegb/plume-ui-react/commit/f66d962c72f33831db504aed722374583b0a5f9c) Thanks [@darioegb](https://github.com/darioegb)! - Button, Input, Textarea, NumberInput, Checkbox, Toggle and Radio follow the parts contract.

  - `Button` renders its icons, text and spinner as the parts `ButtonIcon`, `ButtonLabel` and `ButtonSpinner` (`data-plume-button-*`). Children that hold one of them replace the default composition. The root has `data-plume-button`, `data-busy` and `data-disabled`, no longer lets `index` reach the `<button>`, and exports `ButtonVariant` and `ButtonOwnProps`. With `variant="unstyled"` the Button and its parts drop every Plume class, including the disabled one; the hidden label while `busy` keeps working through `[data-hidden]`.
  - `InputReveal` is a single `<button>` (the extra wrapper `<span>` is gone), so `className` and `style` of the part and its position inside the control are the button's own. Its class is `reveal` instead of `revealButton`, and it carries `data-revealed`. `InputField` no longer applies the base reset or the disabled class when unstyled, and `InputProps` no longer accepts `index`.
  - `Textarea` no longer applies the disabled class when unstyled and exports `TextareaOwnProps`, `TextareaVariant` and `TextareaResize`.
  - `NumberInput` renders its hidden form input as the `NumberInputHidden` part (`data-plume-numberinput-hidden`, with its own `name`, `form` and `ref`). The component still adds it when it has a `name`, unless its children already hold one. It also exports `NumberInputOwnProps`.
  - `RadioGroup` drops its layout classes with `variant="unstyled"`, joins its classes with `joinClasses`, and carries `data-plume-radiogroup`, `data-orientation`, `data-disabled`, `data-invalid` and `data-readonly`. `RadioOwnProps`, `RadioGroupOrientation` and `RadioGroupOwnProps` are exported.
  - `Checkbox`, `Toggle` and `Radio` carry `data-plume-checkbox`, `data-plume-toggle` and `data-plume-radio` and expose `data-disabled`, `data-invalid` and `data-readonly` (and `data-indeterminate` on the Checkbox). `CheckboxOwnProps`, `ToggleOwnProps` and `ToggleVariant` are exported.
  - The contexts of Input, Textarea and NumberInput keep their value while the props do not change, so parts no longer re-render on every render of the root.
  - The `filled` hover of `Input` and `Textarea` mixes the foreground with the surface through `--plume-overlay-hover` instead of black, so it also shows in dark mode.

- [#251](https://github.com/darioegb/plume-ui-react/pull/251) [`cb63d241d4fd801d9401a8668ce902e98d516713`](https://github.com/darioegb/plume-ui-react/commit/cb63d241d4fd801d9401a8668ce902e98d516713) Thanks [@darioegb](https://github.com/darioegb)! - `DatePicker` and `TimePicker` follow the authoring contract. **Breaking:** the `ref` of `DatePicker`, `TimePicker`, `DatePickerInput` and `TimePickerInput` now points to the native `<input>` (it pointed to the root `<div>` of the pickers), and the `inputRef` prop is removed, so pass the ref of react-hook-form's `field` as `ref`. `variant="unstyled"` now drops every Plume class of the calendar, the panel and their parts, including the trigger (`PickerTrigger`), keeping only the structure (grid of days, header row, popup layout) in zero-specificity `data-plume-*` rules. New parts: `DatePickerFormatHint`, `DatePickerDayNumber` and `TimePickerFormatHint`; the root carries `data-plume-datepicker`, the input `data-plume-datepicker-input` and `data-plume-timepicker-input`. The hover and range preview of the days are `data-hovered` and `data-preview` attributes instead of classes. The colors of the calendar and the panel come from the scheme tokens in CSS (`tint`, `tint-strong`, `tint-text`) with no color math in JavaScript, and the `--datepicker-*` variables keep working. The default placeholder of `TimePicker` is `labels.placeholder`. `TimePickerVariant`, `DatePickerPageOwnProps` and the new part types are exported, and the hooks of the contexts are named `useDatePickerContext` and `useTimePickerContext` in their own `*-context.ts` files.

- [#251](https://github.com/darioegb/plume-ui-react/pull/251) [`cc82a212300df53bdb04069718636b5bffb5709f`](https://github.com/darioegb/plume-ui-react/commit/cc82a212300df53bdb04069718636b5bffb5709f) Thanks [@darioegb](https://github.com/darioegb)! - `PinInput` sends every prop of a `Field` to its `<fieldset>`, the element its `ref` already pointed to. **Breaking:** `id` goes to the fieldset instead of the first box (give a `PinInputCell` its own `id` to target a box), and the fieldset also gets `aria-invalid` and `data-readonly`. Clicking the label of a `Field` still focuses the next box to fill. `PinInputOwnProps` is exported.

- [#251](https://github.com/darioegb/plume-ui-react/pull/251) [`58485b92c3fbe2eab9d6add8fb025d41b1a2348c`](https://github.com/darioegb/plume-ui-react/commit/58485b92c3fbe2eab9d6add8fb025d41b1a2348c) Thanks [@darioegb](https://github.com/darioegb)! - `Rating` gets an `outline` variant, which draws the chosen stars as a thicker outline in the color of the rating. A read only `Rating` is now the same `<fieldset>` as the interactive one (a plain group instead of a `<span>`), so it keeps its `aria-label` or the label of its `Field` as its name, and its `aria-describedby` and `aria-invalid`. **Breaking:** the `ref` of `Rating` is typed `HTMLFieldSetElement` instead of `HTMLElement`, and it is the fieldset in both modes. The root also gets `data-disabled`, `data-invalid` and `data-readonly`.

- [#251](https://github.com/darioegb/plume-ui-react/pull/251) [`6ab00cbc1b4c94b1b4fb55e826686a322e150e04`](https://github.com/darioegb/plume-ui-react/commit/6ab00cbc1b4c94b1b4fb55e826686a322e150e04) Thanks [@darioegb](https://github.com/darioegb)! - Select follows the parts contract. **Breaking:** `SelectTrigger` sends its `ref`, `className` and `style` to the same element, its outer `div` (`data-plume-select-trigger`), instead of forwarding the `ref` to the combobox button, so the `ref` is now an `HTMLDivElement`; put the `ref` of a form library on `SelectCombobox` (`<SelectTrigger><SelectField><SelectCombobox ref={field.ref} /></SelectField><SelectChevron /><SelectHidden /></SelectTrigger>`) to keep focusing the control on an error. `SelectTrigger` also takes `title`. **Breaking for CSS that targets the parts:** `data-plume-select-control` is now `data-plume-select-trigger` and `data-plume-select-panel` is `data-plume-select-content`. `SelectClear` is built on `OverlayClose`, so it takes `label` (it defaults to `labels.clear`) and an element as `children` becomes the button, and its `ref` is an `HTMLElement`. The `+N` chip of `SelectChips` reads the new `labels.overflow(hidden)` (default `+N`), a key of `SelectLabels` that translations of the `select` messages can set. The visually hidden list of the chosen options inside the combobox of a chips select is now an exported part, `SelectChipsSummary` (`data-plume-select-chips-summary`). `SelectOwnProps` is exported.

- [#251](https://github.com/darioegb/plume-ui-react/pull/251) [`c3f29d56fe0d56f1f763a2a7ab629437416832cc`](https://github.com/darioegb/plume-ui-react/commit/c3f29d56fe0d56f1f763a2a7ab629437416832cc) Thanks [@darioegb](https://github.com/darioegb)! - Tree follows the parts contract. **Breaking:** `TreeItem` sends its `className`, `style`, `ref`, `id`, `title` and `hidden` to its outermost element (`data-plume-tree-item`, which wraps the row and its group) instead of the `role="treeitem"` element. The `treeitem` is a new part, `TreeItemRow` (`data-plume-tree-item-row`), which the item renders around its other children; write it yourself to give the `treeitem` a class or a ref (`aria-label` of the `TreeItem` still names it). Its Plume class is now `row` instead of `item`. **Breaking for CSS that targets the parts:** `data-plume-tree-label`, `-chevron`, `-checkbox` and `-icon` are renamed to `data-plume-tree-item-label`, `-chevron`, `-checkbox` and `-icon`, `data-plume-tree-node` is gone (the outer element now has `data-plume-tree-item`, which was on the `treeitem`), and `TreeItemGroup` gets `data-plume-tree-item-group`. The item and its row have `data-disabled` next to `data-selected`, `data-expanded` and `data-checked`. A new `outline` variant draws a border around the selected row.

## 0.43.0

### Minor Changes

- [#248](https://github.com/darioegb/plume-ui-react/pull/248) [`f963ad8b1171c8a8e2fa3436bca2c97a2c894c80`](https://github.com/darioegb/plume-ui-react/commit/f963ad8b1171c8a8e2fa3436bca2c97a2c894c80) Thanks [@darioegb](https://github.com/darioegb)! - The theme gets `semantic.borderHover`, `overlays` (`hover`, `active`), `targets.min` and `focusRing.inset`, and the components use them: one hover for the rows, the items and the small buttons, a border on hover that gets lighter in dark mode, 24px hit areas from one token, and every focus ring driven by `--plume-focus-ring-offset` (now `0`) or `--plume-focus-ring-inset`. `shadows.raised` and `shadows.panel` are removed: the Slider thumb uses `md` and the panel of the pickers `lg`. `tailwind.css` adds the `tint`, `tint-strong` and `tint-text` colors.

## 0.42.1

### Patch Changes

- [#246](https://github.com/darioegb/plume-ui-react/pull/246) [`8aa59ef29ea2a4bba7694a9295b7897b9e65e14d`](https://github.com/darioegb/plume-ui-react/commit/8aa59ef29ea2a4bba7694a9295b7897b9e65e14d) Thanks [@darioegb](https://github.com/darioegb)! - `Tabs` calls the latest `onIndexChange` it was given, instead of the first one, when its other props stay the same.

## 0.42.0

### Minor Changes

- [#240](https://github.com/darioegb/plume-ui-react/pull/240) [`adc8dd5d3f8c9a03c10fa681e9f0b5e00378813d`](https://github.com/darioegb/plume-ui-react/commit/adc8dd5d3f8c9a03c10fa681e9f0b5e00378813d) Thanks [@darioegb](https://github.com/darioegb)! - `Carousel` has three variants: `solid`, `overlay` and `unstyled`. The `outline` and `ghost` variants are removed, and a carousel that still asks for them gets buttons with no look of their own. Use `variant="unstyled"` and your own classes for those.

### Patch Changes

- [#240](https://github.com/darioegb/plume-ui-react/pull/240) [`e3a4cbc7ab11e748cd058fa01261af38d6fd4e7c`](https://github.com/darioegb/plume-ui-react/commit/e3a4cbc7ab11e748cd058fa01261af38d6fd4e7c) Thanks [@darioegb](https://github.com/darioegb)! - `CarouselPlayPause` keeps a gap from the slides above it instead of touching them.

- [#240](https://github.com/darioegb/plume-ui-react/pull/240) [`e501c37c85a55cbb3a5adee14a514cf8fe00212e`](https://github.com/darioegb/plume-ui-react/commit/e501c37c85a55cbb3a5adee14a514cf8fe00212e) Thanks [@darioegb](https://github.com/darioegb)! - Set `displayName` on the components that lacked it (`Modal`, `Select`, `Dropdown`, `Drawer`, `Popover`, `Tooltip`, `ToastProvider`, `SidebarProvider`, `TabsProvider`, `PaginatorPages` and some of the parts of the DatePicker, Select, TimePicker and Rating), so React DevTools and the code Storybook generates show their names instead of the minified ones.

- [#240](https://github.com/darioegb/plume-ui-react/pull/240) [`e534688cc4faf202ea0fd416c27bbaf279afa9a2`](https://github.com/darioegb/plume-ui-react/commit/e534688cc4faf202ea0fd416c27bbaf279afa9a2) Thanks [@darioegb](https://github.com/darioegb)! - `FileUploadRemove` no longer has a fixed width, so a text child such as "Discard" fits inside the item instead of overflowing its padding.

- [#240](https://github.com/darioegb/plume-ui-react/pull/240) [`e501c37c85a55cbb3a5adee14a514cf8fe00212e`](https://github.com/darioegb/plume-ui-react/commit/e501c37c85a55cbb3a5adee14a514cf8fe00212e) Thanks [@darioegb](https://github.com/darioegb)! - Keep `border-style: solid` in the base reset of `Input` and `Textarea` (`border: 0 solid` instead of `border: none`), so the `border` utility of Tailwind v3 draws a border on an `unstyled` field even when the preflight sits in a layer before `plume`.

## 0.41.1

### Patch Changes

- [#234](https://github.com/darioegb/plume-ui-react/pull/234) [`1dbeb12059a41314e907a0a0aa3131a9d769eb94`](https://github.com/darioegb/plume-ui-react/commit/1dbeb12059a41314e907a0a0aa3131a9d769eb94) Thanks [@darioegb](https://github.com/darioegb)! - Fix the month list of the `DatePicker` on the 29th, 30th and 31st of a month: it showed March twice and no February (and repeated the 31st month in the months of 30 days), because the names were built by moving today's date to each month.

## 0.41.0

### Minor Changes

- [#231](https://github.com/darioegb/plume-ui-react/pull/231) [`c3c599d5dea5d837050abe670134d1eec70d35ad`](https://github.com/darioegb/plume-ui-react/commit/c3c599d5dea5d837050abe670134d1eec70d35ad) Thanks [@darioegb](https://github.com/darioegb)! - The stylesheets `plume-ui-react/css/<component>.css` no longer import `tokens.css`. Import `plume-ui-react/tokens.css` once, before them, and then the sheet of each component. A bundler that does not remove the repeated `@import` (Vite 7 and earlier) copied the 21 KB of tokens in every sheet: an app with 25 of them shipped 25 copies, 662 KB of CSS instead of 113 KB.

## 0.40.0

### Minor Changes

- [#225](https://github.com/darioegb/plume-ui-react/pull/225) [`d18a3def7230bd5d95ab997eecfca72f63865239`](https://github.com/darioegb/plume-ui-react/commit/d18a3def7230bd5d95ab997eecfca72f63865239) Thanks [@darioegb](https://github.com/darioegb)! - New `plume-ui-react/tailwind.css`, the theme of Plume for Tailwind CSS v4: `@import 'plume-ui-react/tailwind.css'` gives the colors (`bg-primary-solid`, `text-primary-on-solid`, `bg-surface`), the text styles (`text-heading-1`, `text-body`), the radii, shadows, container widths and easings as utilities, and adds `z-modal`, `duration-fast`, `opacity-disabled` and `h-control-md`. They point to the `--plume-*` variables, so they follow the theme and the color mode. With `prefers-reduced-motion: reduce` the duration tokens are 0, so the components and your own `duration-*` utilities stop animating.

## 0.39.0

### Minor Changes

- [#222](https://github.com/darioegb/plume-ui-react/pull/222) [`eaee91a90a7050b7c945711a31b3b6bb4a6a22b5`](https://github.com/darioegb/plume-ui-react/commit/eaee91a90a7050b7c945711a31b3b6bb4a6a22b5) Thanks [@darioegb](https://github.com/darioegb)! - `plume-ui-react/styles.css` puts all the CSS of the package in the cascade layer `plume` (and declares `@layer base, plume, components, utilities;` first), so a `className` or any CSS of yours wins over Plume without `variant="unstyled"`, and so do Tailwind v4 utilities. CSS with no layer also beats Plume now: if you use Bootstrap, `normalize.css` or the preflight of Tailwind v3, import it into a layer that comes before `plume`; see the guide Customizing styles.

  The media queries of the components use one scale of breakpoints, the one of Tailwind v4 (`sm` 40rem, `md` 48rem, `lg` 64rem, `xl` 80rem, `2xl` 96rem). The calendars of the `DatePicker` stack below 48rem (before 45rem) and the `Paginator` tightens its spacing below 40rem (before 30rem).

- [#222](https://github.com/darioegb/plume-ui-react/pull/222) [`c0ec95f694bc58ccbe6293f4e5e2d2a67e7d179b`](https://github.com/darioegb/plume-ui-react/commit/c0ec95f694bc58ccbe6293f4e5e2d2a67e7d179b) Thanks [@darioegb](https://github.com/darioegb)! - Each component has its own stylesheet, `plume-ui-react/css/<component>.css` (`css/button.css`, `css/paginator.css`...), that imports the tokens and the CSS of the components it renders, so an app can load only the CSS it uses. `plume-ui-react/styles.css` stays as it is, with everything.

- [#222](https://github.com/darioegb/plume-ui-react/pull/222) [`ea493ce2f7957f61fd8fcc781dafd795de94e295`](https://github.com/darioegb/plume-ui-react/commit/ea493ce2f7957f61fd8fcc781dafd795de94e295) Thanks [@darioegb](https://github.com/darioegb)! - New design tokens, all customizable in the theme and available as CSS variables and as Tailwind utilities: motion (`duration-fast/normal/slow` and `easing-standard/out/in-out`), `opacity-disabled`, the focus ring (`width`, `offset` and `color`), `border-width-thin/medium/thick`, `control-height-sm/md/lg`, the semantic color `backdrop`, the half steps `0.5`, `1.5` and `2.5` of the spacing scale (`--plume-space-0-5`), the font sizes `3xl` to `5xl`, `letter-spacing`, `font-family-mono`, dark shadows of their own, the shadows `raised` and `panel`, and text styles (`heading-1` to `heading-6`, `body`, `body-sm`, `label` and `caption`).

- [#222](https://github.com/darioegb/plume-ui-react/pull/222) [`5699c0a957010a70b257fe0ccdefea904e4d2366`](https://github.com/darioegb/plume-ui-react/commit/5699c0a957010a70b257fe0ccdefea904e4d2366) Thanks [@darioegb](https://github.com/darioegb)! - `plume-ui-react/styles.css` now declares the default theme as CSS variables (`:root` for light mode and `[data-plume-color-mode='dark']` for dark mode), so the components work without a `<ThemeProvider>`. `<ThemeProvider>` writes inline only the variables that differ from the default, which makes the HTML it renders on the server much smaller. The tokens are also published alone as `plume-ui-react/tokens.css`.

- [#222](https://github.com/darioegb/plume-ui-react/pull/222) [`a9ca543af2575722dc4e907c2ab34004c2703821`](https://github.com/darioegb/plume-ui-react/commit/a9ca543af2575722dc4e907c2ab34004c2703821) Thanks [@darioegb](https://github.com/darioegb)! - New components `Heading` and `Text`, made with the text styles of the theme. `Heading` has a `level` (`h1` to `h6`, the outline of the page) and a `size` (its look, from 1 to 6, which follows the level by default); `Text` has `as` (`p`, `span`, `div`, `label`, `small` or `strong`), `variant` (`body`, `body-sm`, `label`, `caption` or `unstyled`), `muted` and `truncate`. Both take `className`, `style` and `ref`, and `variant="unstyled"` drops the Plume styles. The Tailwind utilities of the text styles are `text-heading-1` to `text-heading-6`, `text-body`, `text-body-sm`, `text-label` and `text-caption`. New tokens `--plume-container-3xs` to `--plume-container-7xl`, the named widths of Tailwind v4 (16 to 80rem), used by the `Modal` for its width. The header of the `Modal` uses the `heading-5` text style (it looks the same).

- [#222](https://github.com/darioegb/plume-ui-react/pull/222) [`117e16b20a77a883314746c2777fdaf5030279af`](https://github.com/darioegb/plume-ui-react/commit/117e16b20a77a883314746c2777fdaf5030279af) Thanks [@darioegb](https://github.com/darioegb)! - The theme API is ready for 1.0. `theme.zIndeces` is now `theme.zIndices` and its keys are names (`sticky`, `overlay`, `modal`, `popover`, `dropdown`, `tooltip`, `toast`) instead of the numbers 0 to 10, in the same order as before; the variables are `--plume-z-<name>` and the Tailwind utilities `z-<name>`. `theme.breakpoints` is in `rem` and `--plume-breakpoint-*` is no longer emitted (a `var()` does not work in `@media`). `theme.sizes`, `--plume-size-*` and `--plume-color-<scheme>-contrast` are removed because nothing used them; use `--plume-color-<scheme>-solid-contrast`.

### Patch Changes

- [#222](https://github.com/darioegb/plume-ui-react/pull/222) [`ea524151b20acdd04fc9c2a720991ca943ddaeee`](https://github.com/darioegb/plume-ui-react/commit/ea524151b20acdd04fc9c2a720991ca943ddaeee) Thanks [@darioegb](https://github.com/darioegb)! - The components now take their spacing, transition times and easing, disabled opacity, focus ring, border widths, control heights, backdrop and shadows from the theme tokens instead of literal values, so a custom theme reaches all of them. The transition times move to the nearest of `fast` (0.15s), `normal` (0.2s) and `slow` (0.3s), so the ones that were 0.1s, 0.12s, 0.18s and 0.22s change by at most 50 ms. The `Popover` widths come from the container scale: `sm` is 16rem (before 14rem), `md` 20rem and `lg` 28rem.

## 0.38.0

### Minor Changes

- [#220](https://github.com/darioegb/plume-ui-react/pull/220) [`35c9dd8d38ec46fd07d6a0cea8259210571a3a72`](https://github.com/darioegb/plume-ui-react/commit/35c9dd8d38ec46fd07d6a0cea8259210571a3a72) Thanks [@darioegb](https://github.com/darioegb)! - `Paginator` always stays on one line and decides by itself how many pages to show: the current one, one on each side and the first and the last, and fewer when the row has no room (on a phone, next to the page size, in a narrow container). The summary is cut with an ellipsis before the row breaks. The `siblingCount` and `boundaryCount` props are removed; if you passed them, remove them.

## 0.37.1

### Patch Changes

- [#214](https://github.com/darioegb/plume-ui-react/pull/214) [`990952a6672cfc1cce13b2af48c5717aa929f311`](https://github.com/darioegb/plume-ui-react/commit/990952a6672cfc1cce13b2af48c5717aa929f311) Thanks [@darioegb](https://github.com/darioegb)! - `Paginator` uses tighter buttons and gaps below 30rem, so the numbered pages and the compact toolbar fit on one row on a phone instead of wrapping.

## 0.37.0

### Minor Changes

- [#212](https://github.com/darioegb/plume-ui-react/pull/212) [`e601c71ca304e82d81ba3c9bb1bcb98524f7189c`](https://github.com/darioegb/plume-ui-react/commit/e601c71ca304e82d81ba3c9bb1bcb98524f7189c) Thanks [@darioegb](https://github.com/darioegb)! - `FileUpload` shows an upload icon in its default dropzone, and the new `FileUploadIcon` part lets you replace it. `Carousel` gains `orientation="vertical"` and `controls="inline"`, and `CarouselDots` gains `appearance` (`dots`, `bars`, `numbers` and `thumbnails`), so the indicators and the layout can change, not only the buttons.

## 0.36.0

### Minor Changes

- [#190](https://github.com/darioegb/plume-ui-react/pull/190) [`4f342b40ae1fea6bfe214480ab24ba0fe42daa2c`](https://github.com/darioegb/plume-ui-react/commit/4f342b40ae1fea6bfe214480ab24ba0fe42daa2c) Thanks [@darioegb](https://github.com/darioegb)! - Pick the active option and close the Select with Alt+ArrowUp, as the listbox keyboard pattern asks.

## 0.35.0

### Minor Changes

- [#187](https://github.com/darioegb/plume-ui-react/pull/187) [`4bcac84f53a3e1cb903afbe00a74e437bedd12e0`](https://github.com/darioegb/plume-ui-react/commit/4bcac84f53a3e1cb903afbe00a74e437bedd12e0) Thanks [@darioegb](https://github.com/darioegb)! - Fix the Modal letting the focus escape with Tab while a Select or a Tooltip is open inside it.

## 0.34.0

### Minor Changes

- [#183](https://github.com/darioegb/plume-ui-react/pull/183) [`9e75372923ccfe03ca8708758af6852426942e97`](https://github.com/darioegb/plume-ui-react/commit/9e75372923ccfe03ca8708758af6852426942e97) Thanks [@darioegb](https://github.com/darioegb)! - `Paginator` drops the `count` prop (number of pages). Give it the `total` of items and the `pageSize`, and it works the pages out; if you only know the number of pages, pass `total={pages * pageSize}`. A `Paginator` with a `total` of `0` now renders an empty pager (so `PaginatorSummary` can show `0–0 of 0`), and one without a `total` renders nothing.

## 0.33.0

### Minor Changes

- [#181](https://github.com/darioegb/plume-ui-react/pull/181) [`483764d4905cd46ee103f562173ca9bbbc81ff99`](https://github.com/darioegb/plume-ui-react/commit/483764d4905cd46ee103f562173ca9bbbc81ff99) Thanks [@darioegb](https://github.com/darioegb)! - `DatePicker` takes `panel` instead of `calendar` to render only the calendar, always visible, so it is the same prop as in `TimePicker`.

## 0.32.0

### Minor Changes

- [#178](https://github.com/darioegb/plume-ui-react/pull/178) [`de0350ab55f9df01c4ad74002c61b4d45f917234`](https://github.com/darioegb/plume-ui-react/commit/de0350ab55f9df01c4ad74002c61b4d45f917234) Thanks [@darioegb](https://github.com/darioegb)! - `DatePicker` takes a `locale` prop (a BCP 47 tag such as `es` or `es-AR`) instead of `config={{ language }}`, and `config` and the `DatePickerConfig` type are removed. It sets the names of the months and days, the default `displayFormat` and the day labels, and falls back to the `locale` of the `LocaleProvider`. See "Upgrading to 1.0".

- [#179](https://github.com/darioegb/plume-ui-react/pull/179) [`8d5acc7c634f7c3fefcd7ff36c92b8b4c0251c44`](https://github.com/darioegb/plume-ui-react/commit/8d5acc7c634f7c3fefcd7ff36c92b8b4c0251c44) Thanks [@darioegb](https://github.com/darioegb)! - `Paginator` gets two new parts and the props to drive them.

  - `PaginatorSummary` shows the range of the current page, such as `11–20 of 54`, and needs `total`. Its text is `labels.summary(from, to, total)`.
  - `PaginatorPageSize` is a `Select` to choose how many items a page has (`options`, `labels.pageSize`). The page changes with it, to keep the first item of the old page in view.
  - `pageSize` is now controllable: `onPageSizeChange` and `defaultPageSize` join it. A `Paginator` that only passed `pageSize` works as before.

  Without children the `Paginator` still renders only the list, so nothing changes for existing code.

## 0.31.0

### Minor Changes

- [#175](https://github.com/darioegb/plume-ui-react/pull/175) [`41c7eab6cb0faf868866523f6a93288da3fc9371`](https://github.com/darioegb/plume-ui-react/commit/41c7eab6cb0faf868866523f6a93288da3fc9371) Thanks [@darioegb](https://github.com/darioegb)! - The focus ring of the controls is drawn against the element instead of 2px away from it, as in most component libraries. The ring inside a container (`Dropdown` items, `Tree`, `Accordion`, `Sidebar`, `List`) is unchanged.

## 0.30.0

### Minor Changes

- [#171](https://github.com/darioegb/plume-ui-react/pull/171) [`a5aea71d6ee7ec16d800ed42fa5e0438c3940370`](https://github.com/darioegb/plume-ui-react/commit/a5aea71d6ee7ec16d800ed42fa5e0438c3940370) Thanks [@darioegb](https://github.com/darioegb)! - One name for the value callback and for flags, before 1.0. The components that report a value use `onValueChange`, and flags are plain adjectives, without `is`. This is a breaking change, so the old names are gone, with no alias:

  - `DatePicker`, `TimePicker` and `RadioGroup`: `onChange` is now `onValueChange` (`RadioGroup` is still called with the value and the event).
  - `Tabs`: `onChange` is now `onIndexChange`, the same name as the `Carousel`.
  - `Button`: `isBusy` is now `busy`.
  - `DatePicker`: `isRange` and `isCalendar` are now `range` and `calendar`, and the `isRange` option of `getDateStringByLanguage` is `range`.
  - `TimePicker`: `isPanel` is now `panel`.
  - `Tabs`: `isLazy` is now `lazy`.

  `Input`, `Textarea`, `Checkbox`, `Toggle` and `Radio`, which are a single native control, keep the `onChange` of the element. The guide Upgrading to 1.0 has a table with every change.

  The `Carousel` can also translate the `aria-roledescription` of the carousel and of each slide, with `labels.roleDescription` and `labels.slideRoleDescription`.

## 0.29.1

### Patch Changes

- [#167](https://github.com/darioegb/plume-ui-react/pull/167) [`16d936f11ee417cc3d12b89b5f1e7c3f448eddd7`](https://github.com/darioegb/plume-ui-react/commit/16d936f11ee417cc3d12b89b5f1e7c3f448eddd7) Thanks [@darioegb](https://github.com/darioegb)! - `DatePicker` commits a date typed by hand as soon as the text is complete and valid, instead of 500 ms later. A form that was submitted right after typing (Enter, or a click on the submit button) used to validate the previous value, for example with react-hook-form.

## 0.29.0

### Minor Changes

- [#165](https://github.com/darioegb/plume-ui-react/pull/165) [`678940ed83d940b302fba5d7830e3f165f48cf18`](https://github.com/darioegb/plume-ui-react/commit/678940ed83d940b302fba5d7830e3f165f48cf18) Thanks [@darioegb](https://github.com/darioegb)! - Accessibility sweep of the 44 components in light and dark mode, checked with axe.

  - `Button` with `isBusy` no longer sets the native `disabled`: it keeps the focus, is announced with `aria-busy` and `aria-disabled`, and ignores its clicks. The label still names it while busy.
  - `Popover` is no longer a focus trap: Tab past its last control closes it and moves on, as a non-modal dialog should. Escape and outside presses work as before.
  - A `Toast` stays longer when its text is longer, and one with an `action` stays until it is dismissed or acted on, unless it sets its own `duration`.
  - `Spinner` without `color` takes the foreground of the theme, so it shows in dark mode.
  - `ThemeProvider` sets `color-scheme`, so native controls and scrollbars follow the color mode.
  - `Select` announces "no results" through a live region that is always in the page, and `Field` announces its error with `role="alert"`.
  - `Paginator` and `Carousel` keep the focus when the arrow you were pressing becomes unavailable.
  - Forced colors (Windows high contrast) support in `Avatar` status, `Button`, `DatePicker`, `Rating`, `Slider`, `Spinner`, `Stepper`, `Tabs` and `TimePicker`, and a status that does not depend on color alone in `Avatar` and `Badge`.
  - Larger touch targets for the `Slider` thumb and the `Carousel` dots, and `Button`, `Select` and `Spinner` respect `prefers-reduced-motion`.
  - Text contrast on the hover and active states of `Button` and the selected item of `Tree`.

## 0.28.1

### Patch Changes

- [#162](https://github.com/darioegb/plume-ui-react/pull/162) [`8e6cd6021d023fb3cd445baea84790245ba92554`](https://github.com/darioegb/plume-ui-react/commit/8e6cd6021d023fb3cd445baea84790245ba92554) Thanks [@darioegb](https://github.com/darioegb)! - Every prop and every part has a JSDoc description, with `@default` when it has one, so the editor shows it on hover. The docs pages list them in an API reference generated from these types.

## 0.28.0

### Minor Changes

- [#158](https://github.com/darioegb/plume-ui-react/pull/158) [`66bf8a55f4345abce8354df220416bdab6f7a059`](https://github.com/darioegb/plume-ui-react/commit/66bf8a55f4345abce8354df220416bdab6f7a059) Thanks [@darioegb](https://github.com/darioegb)! - `Slider` and `Rating` are made of exported parts (`SliderBody`, `SliderTrack`, `SliderRange`, `SliderMarks`, `SliderMarkItem`, `SliderMarkLabel`, `SliderThumb`, `RatingItem`, `RatingEmpty`, `RatingFilled`, `RatingRadio`, `RatingValueText`), each with its own `className`, `style` and `ref`, and `classNames`, `SliderPart` and `RatingPart` are removed. With this, no component takes `classNames` any more: every element is a part. See "Upgrading to 1.0".

### Patch Changes

- [#159](https://github.com/darioegb/plume-ui-react/pull/159) [`08bd73edd524dd82e0b60b788d0e1c876fd55352`](https://github.com/darioegb/plume-ui-react/commit/08bd73edd524dd82e0b60b788d0e1c876fd55352) Thanks [@darioegb](https://github.com/darioegb)! - The focus ring of an `Input` with addons (`InputAddon`) now surrounds only the field area, not the addons too. It sits on `InputControl`, with square corners on the side of an addon.

## 0.27.0

### Minor Changes

- [#154](https://github.com/darioegb/plume-ui-react/pull/154) [`52fb7275f707ce229703697d0b8d53d2d8d9da58`](https://github.com/darioegb/plume-ui-react/commit/52fb7275f707ce229703697d0b8d53d2d8d9da58) Thanks [@darioegb](https://github.com/darioegb)! - `Collapse`, `ProgressBar`, `Table`, `Carousel`, `Paginator` and `FileUpload` are made of exported parts (`CollapseClip`, `CollapseBody`, `ProgressBarTrack`, `ProgressBarIndicator`, `ProgressBarValue`, `TableElement`, `TableLoading`, `TableEmptyCell`, `TableHeadSort`, `TableHeadSortIcon`, `CarouselDot`, `PaginatorList`, `PaginatorItem`, `PaginatorPages`, `PaginatorPage`, `PaginatorEllipsis`, `PaginatorFirst`, `PaginatorPrevious`, `PaginatorNext`, `PaginatorLast`, `FileUploadDropzone`, `FileUploadInput`, `FileUploadPrompt`, `FileUploadList`, `FileUploadItem`, `FileUploadName`, `FileUploadSize`, `FileUploadRemove`, `FileUploadProgress`, `FileUploadErrors`, `FileUploadError`), each with its own `className`, `style` and `ref`, and `classNames` is removed from them. The `className` and `style` of `Table` now go to its scrolling container (the `<table>` is `TableElement`), and those of `TableEmpty` go to its row. `ProgressBar` is now a client component. See "Upgrading to 1.0".

## 0.26.0

### Minor Changes

- [#151](https://github.com/darioegb/plume-ui-react/pull/151) [`99352042ea5ec025d22491d3a7358901ce5a4d87`](https://github.com/darioegb/plume-ui-react/commit/99352042ea5ec025d22491d3a7358901ce5a4d87) Thanks [@darioegb](https://github.com/darioegb)! - `Accordion`, `Breadcrumb`, `Stepper`, `Sidebar`, `Modal`, `Drawer`, `Toast`, `Dropdown` and `Tree` are made of exported parts (`AccordionHeading`, `AccordionTitle`, `AccordionIcon`, `AccordionBody`, `BreadcrumbList`, `StepIndicatorContent`, `StepIndicatorLabel`, `SidebarBackdrop`, `SidebarItemIcon`, `SidebarItemLabel`, `ModalBackdrop`, `DrawerBackdrop`, `Toast`, `ToastIcon`, `ToastBody`, `ToastTitle`, `ToastDescription`, `ToastActionButton`, `ToastDismiss`, `DropdownItemIcon`, `DropdownItemLabel`, `DropdownItemShortcut`, `TreeItemChevron`, `TreeItemCheckbox`, `TreeItemIcon`), each with its own `className`, `style` and `ref`, and `classNames` is removed from them. `ToastProvider` takes a `render` function to compose the toasts created with `useToast()`. `Tabs`, `Navbar`, `Popover` and `Tooltip` already were made of parts and now take `style` in each of them. See "Upgrading to 1.0".

## 0.25.0

### Minor Changes

- [#149](https://github.com/darioegb/plume-ui-react/pull/149) [`63509834dbd8e6f549b242c3d8fe46d7198410d6`](https://github.com/darioegb/plume-ui-react/commit/63509834dbd8e6f549b242c3d8fe46d7198410d6) Thanks [@darioegb](https://github.com/darioegb)! - `Alert`, `Chip`, `Avatar` (with `AvatarGroup`), `EmptyState`, `Divider` and `Skeleton` are made of exported parts (`AlertIcon`, `AlertContent`, `AlertAction`, `AlertDismiss`, `ChipIcon`, `ChipLabel`, `ChipRemove`, `AvatarImage`, `AvatarFallback`, `AvatarStatusDot`, `AvatarOverflow`, `EmptyStateIcon`, `EmptyStateTitle`, `EmptyStateDescription`, `EmptyStateAction`, `DividerLabel`, `SkeletonLine`), each with its own `className`, `style` and `ref`, and `classNames` is removed from them. Without parts they render the same default composition as before. `EmptyState`, `Divider` and `Skeleton` stay Server Component safe. See "Upgrading to 1.0".

## 0.24.0

### Minor Changes

- [#144](https://github.com/darioegb/plume-ui-react/pull/144) [`fe5bfbc0f5f9f8bd60aded21611dc873758c478b`](https://github.com/darioegb/plume-ui-react/commit/fe5bfbc0f5f9f8bd60aded21611dc873758c478b) Thanks [@darioegb](https://github.com/darioegb)! - `Select`, `DatePicker` and `TimePicker` are made of exported parts (`SelectField`, `SelectCombobox`, `SelectChips`, `SelectChip`, `SelectOptionIcon`, `DatePickerField`, `DatePickerTrigger`, `DatePickerHeader`, `DatePickerGrid`, `DatePickerDay`, `DatePickerFooter`, `TimePickerHours`, `TimePickerMinutes`, `TimePickerOption`, `TimePickerTrigger`...), each with its own `className`, `style` and `ref`, and `classNames` is removed from them. Without children they render the same default composition as before, and the data-driven parts (chips, days, months, years, time options) take a render function. See "Upgrading to 1.0".

## 0.23.0

### Minor Changes

- [#141](https://github.com/darioegb/plume-ui-react/pull/141) [`b244032b281b9f8158a4925a1cf2a162d0e91ca7`](https://github.com/darioegb/plume-ui-react/commit/b244032b281b9f8158a4925a1cf2a162d0e91ca7) Thanks [@darioegb](https://github.com/darioegb)! - `Input`, `Textarea`, `NumberInput` and `PinInput` are made of exported parts (`InputField`, `InputReveal`, `InputAddon`, `InputElement`, `InputControl`, `InputGroup`, `TextareaField`, `TextareaCount`, `TextareaStatus`, `NumberInputField`, `NumberInputDecrement`, `NumberInputIncrement`, `PinInputCell`, `PinInputHidden`), each with its own `className`, `style` and `ref`, and `classNames` is removed from them. Without children the components render the same default composition as before. The `ref` of the root is always the native field. See "Upgrading to 1.0".

## 0.22.0

### Minor Changes

- [#138](https://github.com/darioegb/plume-ui-react/pull/138) [`bdb5b4e073f69ca1b6101691c416b26bd520c389`](https://github.com/darioegb/plume-ui-react/commit/bdb5b4e073f69ca1b6101691c416b26bd520c389) Thanks [@darioegb](https://github.com/darioegb)! - `Checkbox`, `Radio` and `Toggle` are bare controls: a single `<input>` with no wrapper and no text of their own, so there is one `<label>` per control. The visible text comes from `Field`, which has a new `orientation="inline"` (control first, label after, helper and error text under the label). `className` and `style` go to the `<input>`, and `classNames`, `CheckboxPart`, `RadioPart`, `TogglePart` and the `labelsItself` hook of `Field` are removed. See "Upgrading to 1.0".

## 0.21.0

### Minor Changes

- [#135](https://github.com/darioegb/plume-ui-react/pull/135) [`42a207834c7097bd4fa2f49d286dffbdc3ad76a1`](https://github.com/darioegb/plume-ui-react/commit/42a207834c7097bd4fa2f49d286dffbdc3ad76a1) Thanks [@darioegb](https://github.com/darioegb)! - Add `LocaleProvider` and `useLocale`: one place to give the texts of every component (`messages`, typed by `PlumeMessages`) and the `locale`, with the order `labels` prop, then provider, then English default. The messages can change at runtime, and the `DatePicker` takes its language from the `locale`. `Button` and `Spinner` become client components because they read the provider. The single texts of `Spinner` (`label`), `SidebarToggle`, `NavbarToggle` and the close button of the overlays are translatable from the provider too.

## 0.20.0

### Minor Changes

- [#132](https://github.com/darioegb/plume-ui-react/pull/132) [`12ebb0d3e15f1b0c7ac695c3d51b27dbe88006bc`](https://github.com/darioegb/plume-ui-react/commit/12ebb0d3e15f1b0c7ac695c3d51b27dbe88006bc) Thanks [@darioegb](https://github.com/darioegb)! - Every text the library shows or announces is changed with a typed `labels` prop (`PaginatorLabels`, `SelectLabels`...), and the loose props (`nextLabel`, `getPageLabel`, `revealLabel`, `emptyText`, `statusLabels`, `dismissLabel`...) are removed. `DatePicker` and `TimePicker` take `labels` instead of `config.labels` and `config.footer`, and the calendar navigation texts can be translated. `FileUpload` also translates its prompt, rejections and file sizes, `Carousel` takes one `labels` for all its parts, and `Spinner` takes `label`. See "Upgrading to 1.0" for the full table.

## 0.19.0

### Minor Changes

- [#130](https://github.com/darioegb/plume-ui-react/pull/130) [`b2d8a189dcc85cd52afc7529863a69dc2ee40493`](https://github.com/darioegb/plume-ui-react/commit/b2d8a189dcc85cd52afc7529863a69dc2ee40493) Thanks [@darioegb](https://github.com/darioegb)! - `className` and `style` now go to the outermost element a component renders, and `classNames.input` reaches the native control. `Input` with addons, elements or a reveal button, `Textarea` with `showCount`, `DatePicker`, `TimePicker` and the `DatePickerInput` and `TimePickerInput` parts put `className` on the wrapper instead of the `<input>` or `<textarea>`. Use `classNames.input` to style the native control. `DatePicker` also takes `classNames.calendar`.

## 0.18.0

### Minor Changes

- [#127](https://github.com/darioegb/plume-ui-react/pull/127) [`de918fae9f4c494e2c7473ccdf8275dc2501b0f7`](https://github.com/darioegb/plume-ui-react/commit/de918fae9f4c494e2c7473ccdf8275dc2501b0f7) Thanks [@darioegb](https://github.com/darioegb)! - Removes what was left as an alias or deprecated before 1.0. The loose class props of the parts are gone in favor of `classNames`: `inputClassName`, `labelClassName`, `revealClassName`, `countClassName`, `panelClassName`, `backdropClassName`, `bodyClassName`, `listClassName`, `separatorClassName`, `toastClassName`, `lineClassName`, `indicatorClassName`, `valueClassName`, `dotClassName`, `containerClassName`, `loadingClassName`, `sortClassName` and `emptyStateClassName`. The `useClickOutside` hook is removed. The docs have an "Upgrading to 1.0" guide with the equivalences, instead of the migration guide from the `@plume-ui-react/*` packages.

## 0.17.0

### Minor Changes

- [#124](https://github.com/darioegb/plume-ui-react/pull/124) [`86776c2250fbd1286bee7e8acad1b0adde49903f`](https://github.com/darioegb/plume-ui-react/commit/86776c2250fbd1286bee7e8acad1b0adde49903f) Thanks [@darioegb](https://github.com/darioegb)! - Every component now styles its inner parts through one prop, `classNames`, a record keyed by part (`Partial<Record<<Name>Part, string>>`, with the `<Name>Part` type exported). It is available in `Checkbox`, `Radio`, `Toggle`, `PinInput`, `Input`, `Textarea`, `SelectGroup`, `TimePicker`, `Sidebar`, `AccordionContent`, `Breadcrumb`, `ModalContent` (and `DrawerContent`), `ToastProvider`, `Skeleton`, `Collapse`, `ProgressBar`, `CarouselDots`, `Table`, `TableHead` and `TableEmpty`, next to the ones that already had it. The loose props they replace are deprecated and still work: `inputClassName`, `labelClassName`, `revealClassName`, `countClassName`, `panelClassName`, `backdropClassName`, `bodyClassName`, `listClassName`, `separatorClassName`, `toastClassName`, `lineClassName`, `indicatorClassName`, `valueClassName`, `dotClassName`, `containerClassName`, `loadingClassName`, `sortClassName` and `emptyStateClassName`.

## 0.16.0

### Minor Changes

- [#121](https://github.com/darioegb/plume-ui-react/pull/121) [`d1bcbd358ccd71fbc9a2fc77125b01cd8ac32900`](https://github.com/darioegb/plume-ui-react/commit/d1bcbd358ccd71fbc9a2fc77125b01cd8ac32900) Thanks [@darioegb](https://github.com/darioegb)! - `TimePicker` is now a compound component like the `DatePicker`: on its own it works as before, and it also takes `TimePickerInput` (the field and the button that opens the panel) and `TimePickerPanel` (the lists of hours and minutes) as children. With `isPanel` it shows only the lists, always visible and without the input. The `DatePicker` and the `TimePicker` now close with the same `useFloatingPanel` as the Popover, the Dropdown and the Select, so pressing Escape with a picker open inside a `Modal` closes only the picker. Their fields are now built on the `Input`, so they look the same as an `Input` in every variant, size and shape, and the button that opens the picker stays inside the field in the `unstyled` variant too.

## 0.15.0

### Minor Changes

- [#116](https://github.com/darioegb/plume-ui-react/pull/116) [`ef595db4d821ee71388b2d47323a46bd6f1d7a6b`](https://github.com/darioegb/plume-ui-react/commit/ef595db4d821ee71388b2d47323a46bd6f1d7a6b) Thanks [@darioegb](https://github.com/darioegb)! - `DatePicker` is now a compound component. On its own it works as before, and it also takes `DatePickerInput` (the field and the button that open the calendar) and `DatePickerCalendar` (the calendar) as children to choose what it shows and in which order. The calendar closes with `useDismiss`: with Escape from anywhere, which gives the focus back to the input, and with a press outside (`pointerdown` instead of `mousedown`). `config.labels` sets the name of the calendar and of the button that opens it. `useClickOutside` is marked as deprecated.

- [#116](https://github.com/darioegb/plume-ui-react/pull/116) [`72e74e65eb56f6133fda1ed92dd75cf4b9a94a80`](https://github.com/darioegb/plume-ui-react/commit/72e74e65eb56f6133fda1ed92dd75cf4b9a94a80) Thanks [@darioegb](https://github.com/darioegb)! - The `variant`, `size` and `shape` of the `DatePicker` now go on the `DatePicker` itself, also when it has children, and style the input and the calendar together: `outline` has a bordered calendar, `filled` a tinted one with an accent line, `underline` a square one with an accent line, `unstyled` none of them, and `size` scales the days. The always visible calendar (`isCalendar`) now stays in the page flow and shrinks to the width of its container. New `TimePicker`: a field and a popup with lists of hours and minutes (optionally `hour12` with AM/PM and a `minuteStep`) whose value is a `HH:mm` string, with `variant`, `size`, `shape`, `colorScheme` and `config.labels`. The calendar and the time list now open in a portal, so they no longer open away from the input inside a transformed container, and the hover of their options adapts to the dark mode. A date typed in the `DatePicker` input now calls `onChange`.

- [#116](https://github.com/darioegb/plume-ui-react/pull/116) [`551b61fafde8ed643f4adf367bff1b923061a03e`](https://github.com/darioegb/plume-ui-react/commit/551b61fafde8ed643f4adf367bff1b923061a03e) Thanks [@darioegb](https://github.com/darioegb)! - Adds `Divider`, a line that separates two groups of content, horizontal or vertical, solid, dashed or dotted, with an optional label between two lines. `ListDivider` and `DropdownSeparator` now use it.

- [#116](https://github.com/darioegb/plume-ui-react/pull/116) [`4addc90990c850277caea8bf9a46d996e1191909`](https://github.com/darioegb/plume-ui-react/commit/4addc90990c850277caea8bf9a46d996e1191909) Thanks [@darioegb](https://github.com/darioegb)! - `Tab` and `TabPanel` now get their position from context instead of having it injected into their props, so a tab or a panel wrapped by another component (a tooltip, for example) keeps working, and a conditional tab doesn't shift the ones after it. Pass `index` to each tab or panel when one wrapper holds several of them. The internal `isActive` prop of `Tab` is gone: the active tab is the one at the `index` of `Tabs`.

### Patch Changes

- [#116](https://github.com/darioegb/plume-ui-react/pull/116) [`551b61fafde8ed643f4adf367bff1b923061a03e`](https://github.com/darioegb/plume-ui-react/commit/551b61fafde8ed643f4adf367bff1b923061a03e) Thanks [@darioegb](https://github.com/darioegb)! - Cleans up what SonarCloud reported: CSS Modules `@value` declarations are replaced by the values they held, the unused loader styles of `Spinner` are gone, and `Input`, `ThemeProvider`, the focus trap and a few utilities follow the rules Sonar flagged. No behavior changes.

## 0.14.0

### Minor Changes

- [#113](https://github.com/darioegb/plume-ui-react/pull/113) [`c1d060cab1145c6b6b076fb4666d186d69d7a393`](https://github.com/darioegb/plume-ui-react/commit/c1d060cab1145c6b6b076fb4666d186d69d7a393) Thanks [@darioegb](https://github.com/darioegb)! - Adds `Avatar` (with `AvatarGroup`), `Alert` (with `AlertTitle` and `AlertDescription`) and `Drawer` (with `DrawerTrigger`, `DrawerContent`, `DrawerHeader`, `DrawerBody`, `DrawerFooter` and `DrawerClose`). `Avatar` shows an image, the initials of a name or an icon, a presence status and a stacked group with a counter. `Alert` is the inline message with `info`, `success`, `warning` and `error` statuses, an action and a dismiss button. `Drawer` is a `Modal` that slides in from the left, the right, the top or the bottom, with rounded or square corners. `Spinner` accepts an `aria-label`.

## 0.13.0

### Minor Changes

- [#110](https://github.com/darioegb/plume-ui-react/pull/110) [`8b065b8a912bec517085f5fad49b0d520909ad7f`](https://github.com/darioegb/plume-ui-react/commit/8b065b8a912bec517085f5fad49b0d520909ad7f) Thanks [@darioegb](https://github.com/darioegb)! - Adds `EmptyState`, for when a list, a table or a page has nothing to show: an icon, a title, a description and an action, all optional. `TableEmpty` uses it, so it takes the same `title`, `description`, `icon` and `action`.

- [#110](https://github.com/darioegb/plume-ui-react/pull/110) [`5f9a27dcfa0c55c7fd95ff734a131dc923ef1d13`](https://github.com/darioegb/plume-ui-react/commit/5f9a27dcfa0c55c7fd95ff734a131dc923ef1d13) Thanks [@darioegb](https://github.com/darioegb)! - Adds `useTableState`, a hook that keeps the sort, the filters, the page and the selection of a `Table`. In client mode it returns the rows of the current page already filtered and sorted. With `manual` (server side) it only keeps the params to send and takes the rows and the total from you. `getSortProps(column)` gives the props for a `TableHead`, and the page, `pageCount` and `setPage` feed a `Paginator`. `Table` also gets a `loading` prop (`aria-busy`, a translucent veil and a `Spinner` named by `loadingLabel`) and a `TableEmpty` row for when there is nothing to show.

## 0.12.0

### Minor Changes

- [#107](https://github.com/darioegb/plume-ui-react/pull/107) [`cab5cd649c7a1e4bb19fd1e71f3a3b0c629ffa13`](https://github.com/darioegb/plume-ui-react/commit/cab5cd649c7a1e4bb19fd1e71f3a3b0c629ffa13) Thanks [@darioegb](https://github.com/darioegb)! - Adds `Paginator`, `Slider` and `Tree`.

  `Paginator` is a navigation landmark with buttons for the pages, the previous and the next one, and with `showEdges` the first and the last. It takes `count` (or `total` and `pageSize`), and folds long lists behind an ellipsis around the current page with `siblingCount` and `boundaryCount`, always showing the same number of items. The current page has `aria-current="page"`, every text can be translated (`previousLabel`, `nextLabel`, `firstLabel`, `lastLabel` and `getPageLabel`), and it is built on `Button`. It has `solid`, `outline` and `ghost` variants.

  `Slider` is built on native `<input type="range">` inputs, so it keeps the browser's keyboard, touch and form behavior, and draws the track, the filled part and the marks around them. It takes a number or a pair for a range with two thumbs that can't cross (pressing the track moves the nearest one), `min`, `max`, `step`, `marks` with optional labels, `orientation`, `formatValue` for the value text, `onValueChange` while dragging and `onValueCommit` for the final value. It takes the `FieldControlProps` of `Field` and forwards the ref to the input. It has `solid` and `outline` variants.

  `Tree` (with `TreeItem`, `TreeItemLabel` and `TreeItemGroup`) follows the WAI-ARIA tree view pattern: `role="tree"`, `aria-level`, `aria-expanded` and `aria-selected`, a roving tab stop, arrow keys, `Home`, `End`, `Enter`, `Space` and typeahead. It selects one item, several or none (`selection`), or shows a checkbox on every item with `selection="checkbox"`, which uses `aria-checked`, shows the mixed state of a branch and cascades between a branch and its items (`cascade`), for lists such as permissions. The open branches can be controlled (`expanded`, `defaultExpanded`, `onExpandedChange`). It has `solid`, `ghost` and `accent` variants.

  `Button` accepts `aria-current`. Every one of them has an `unstyled` variant that keeps the structure and drops the Plume styles.

## 0.11.0

### Minor Changes

- [#104](https://github.com/darioegb/plume-ui-react/pull/104) [`2db44882341aa1d89780f82511a7eda01b73cb9d`](https://github.com/darioegb/plume-ui-react/commit/2db44882341aa1d89780f82511a7eda01b73cb9d) Thanks [@darioegb](https://github.com/darioegb)! - `ProgressBar` can write its percentage next to the bar with `showValue`. `formatValue` changes the text (for example "3 of 10") and `valueClassName` styles it. The text is hidden from screen readers, which already get the value from the progress bar, and an indeterminate bar shows none.

- [#104](https://github.com/darioegb/plume-ui-react/pull/104) [`bffd23a1dbab1d0a071b37f62493f3acfec9affa`](https://github.com/darioegb/plume-ui-react/commit/bffd23a1dbab1d0a071b37f62493f3acfec9affa) Thanks [@darioegb](https://github.com/darioegb)! - Adds the utility components of the 1.0 catalog.

  `Collapse` is a box that opens and closes with a height animation, driven by its `open` prop. Its content sits in a box with `filled`, `outline` and `accent` variants, a `colorScheme` and a `size`. A closed one is hidden from assistive technology and can't be focused, and the animation is turned off with `prefers-reduced-motion`. `AccordionContent` is built on it.

  `Table` (with `TableCaption`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead` and `TableCell`) is a semantic table with `plain`, `bordered` and `striped` variants, three densities, `hoverable` rows, a `selected` row and a `stickyHeader` with `maxHeight`. A `TableHead` with `onSort` becomes a button and `sort` sets `aria-sort`. When the table doesn't fit, its box becomes a focusable region named like the table so the keyboard can scroll it.

  `Carousel` (with `CarouselSlides`, `CarouselSlide`, `CarouselPrev`, `CarouselNext`, `CarouselDots` and `CarouselPlayPause`) follows the WAI-ARIA carousel pattern. The slides use the browser's scroll snapping, so swipe, wheel and keyboard scrolling stay in sync with the buttons and the dots, and only the visible slide can be reached. It can be controlled (`index`, `defaultIndex`, `onIndexChange`), `loop`, and `autoplay` with a pause on hover and focus, a play and pause button, and no motion with `prefers-reduced-motion`. It has `solid`, `outline`, `ghost` and `overlay` variants.

  `FileUpload` is a real file input with a dropzone for drag and drop and a list of the chosen files with a button to remove each one. `accept`, `maxSize` and `maxFiles` leave out the files that don't fit and say why (`onReject`, `formatRejection`). It takes the `FieldControlProps` of `Field`, forwards the ref to the input and keeps the input in sync with the list, so it works with react-hook-form and in a plain form. `progress` shows a `ProgressBar` with its percentage under each file that has a value. It has `outline`, `bordered` and `filled` variants.

  Every one of them has an `unstyled` variant that keeps the structure and drops the Plume styles, and takes a class for each part.

## 0.10.0

### Minor Changes

- [#101](https://github.com/darioegb/plume-ui-react/pull/101) [`8aab2780f40dbf09a2dd40ebbcef89fdb684289c`](https://github.com/darioegb/plume-ui-react/commit/8aab2780f40dbf09a2dd40ebbcef89fdb684289c) Thanks [@darioegb](https://github.com/darioegb)! - Adds the navigation components of the 1.0 catalog.

  `Breadcrumb` (with `BreadcrumbItem`, `BreadcrumbLink` and `BreadcrumbSeparator`) shows the path of the current page. It is a `<nav>` named "Breadcrumb" with an ordered list, the current page has `aria-current="page"`, and the separators are decorative, can be any node, and the last one is not shown. It has `plain` (underlined links) and `filled` variants.

  `Stepper` (with `Step`, `StepIndicator`, `StepTitle`, `StepDescription` and `StepSeparator`) shows the progress of a process, horizontal or vertical. `activeStep` marks the current step, the ones before it are completed and the ones after it upcoming; the state is in `data-state` on every part and in `aria-current="step"`, and a screen reader says "Completed" or "Not started" (`statusLabels` translates them). Each step finds its position from the `Stepper`, so a step can be wrapped in your own component. It has `solid` and `outline` variants.

  `Navbar` (with `NavbarBrand`, `NavbarContent`, `NavbarItem` and `NavbarToggle`) is the bar at the top of a page. Below a `breakpoint` (`sm`, `md`, `lg` or `never`) its content folds behind a toggle with `aria-expanded` and `aria-controls`; the folding is CSS only, so it works on the server, and <kbd>Esc</kbd> or a press outside closes the menu. The menu can be controlled with `open`, `defaultOpen` and `onOpenChange`. It has `plain`, `filled` and `solid` variants and can be `sticky`.

  `Sidebar` (with `SidebarProvider`, `SidebarContent`, `SidebarItem` and `SidebarToggle`) is the navigation of an app. On a wide screen it collapses to a rail of icons (`collapsed`, `defaultCollapsed`, `onCollapsedChange`); below a `breakpoint` it leaves the page and opens over it as a modal dialog that traps the focus, locks the scroll of the page and closes with <kbd>Esc</kbd> or a press on the backdrop (`open`, `defaultOpen`, `onOpenChange`). The provider is separate so the toggle can live anywhere, for example in the header of the page. It has `plain`, `filled` and `solid` variants, opens from the `left` or the `right`, and with `breakpoint="never"` it stays docked at every width.

  Every one of them has an `unstyled` variant that keeps the structure and drops the Plume styles, and takes a class for each part.

## 0.9.0

### Minor Changes

- [#96](https://github.com/darioegb/plume-ui-react/pull/96) [`680224f5a46c133bd99701e42a6ff1c21bdd7f44`](https://github.com/darioegb/plume-ui-react/commit/680224f5a46c133bd99701e42a6ff1c21bdd7f44) Thanks [@darioegb](https://github.com/darioegb)! - Makes the floating panels fit a phone. The `Select`, the `Dropdown`, the `Popover` and the `DatePicker` now measure the room they have next to their trigger and never grow past it: a long list scrolls inside the panel (`overscroll-behavior: contain`, so the page behind does not move) instead of running off the bottom of the screen, where it could not be reached. The room is exposed as the `--plume-available-height` and `--plume-available-width` custom properties on the panel. The `DatePicker` calendar is now placed with the same logic, so it no longer overflows the right edge of a narrow screen, and a range picker stacks its two months in a column on a small screen.

  Changes how the `Select` marks the options of a `multiple` select: a chosen option now shows the same check at its end as in a single select, instead of a checkbox. The `checkbox` part of `SelectOption` `classNames` is gone; style `check`, which now applies to both.

  Adds `showCount` to the `Textarea`: it shows how many characters there are under the field (`12`, or `12 / 200` with `maxLength`), links the count to the textarea for screen readers, announces how many characters are left when few remain, and marks the count at the limit. `formatCount` and `formatRemaining` change the texts and `countClassName` styles the count.

  The remove button of a `Chip` keeps its look but has a hit area of at least 24px, so it can be pressed with a finger.

## 0.8.0

### Minor Changes

- [#95](https://github.com/darioegb/plume-ui-react/pull/95) [`a7ed1c381389b64b99c5038dc5462f2c314995fc`](https://github.com/darioegb/plume-ui-react/commit/a7ed1c381389b64b99c5038dc5462f2c314995fc) Thanks [@darioegb](https://github.com/darioegb)! - Adds `NumberInput`: a field for a number, with buttons to subtract and add and the keyboard of a spin button (<kbd>↑</kbd> and <kbd>↓</kbd> add `step`, <kbd>PageUp</kbd> and <kbd>PageDown</kbd> a `largeStep`, <kbd>Home</kbd> and <kbd>End</kbd> go to `min` and `max`). It is a text input with `role="spinbutton"` rather than `type="number"`, so the mouse wheel does not change it and the text can be a partial number while the user types; the value is clamped to `min`/`max` and rounded to `precision` when the field loses focus or on <kbd>Enter</kbd>, and it is `null` when the field is empty. `format` and `parse` show and read a currency, a unit or a locale, and the formatted text is exposed as `aria-valuetext`. The buttons keep adding while they are held, and with a `name` the plain number is submitted in a hidden input. It has the `outline`, `filled`, `underline` and `unstyled` variants of `Input`, composes with `Field`, and `classNames` styles its `input`, `decrement` and `increment`.

  Adds `PinInput`: a row of one-character boxes for a one-time code or a PIN. Typing moves to the next box, <kbd>Backspace</kbd> goes back, the arrows, <kbd>Home</kbd> and <kbd>End</kbd> move between them, and a pasted code (or one that arrives whole from the autofill of a phone) is spread over the boxes. `type` limits the characters to digits, letters and digits, or anything but spaces, `mask` hides them, `onComplete` runs with the last box and `focusOnMount` focuses the first. It is a `<fieldset>` with one named input per character (`Digit 1 of 6`) and a single tab stop on the next box to fill; with a `name` the code is submitted in a hidden input, and it composes with `Field`.

  Adds `Rating`: a row of stars, or of any icon, to give or show a score. It is a group of radio buttons, so the arrows change the score, and `allowHalf` gives every star two radios for half scores. The stars follow the pointer as a preview, `clearable` lets the user remove the score, and `icon`, `emptyIcon`, `classNames` and `getItemLabel` change how it looks and is announced. A `readOnly` rating is text (`3 out of 5`) with the icons hidden, not a group of disabled radios. It composes with `Field` and takes the `solid` and `unstyled` variants.

  `Input` gets `revealable`: with `type="password"` it adds a button, in the place of `elementAfter`, that shows or hides the password (a toggle button with `aria-pressed`, named by `revealLabel`, and styled in `unstyled` with `revealClassName`). It also accepts `autoComplete`, and the group of an `Input` keeps its row in the `unstyled` variant. The addons of an `Input` now line up with it: they have the height of the field, a single border between them and the input, and square corners where they touch (they follow the `pill` shape), also with an `elementBefore` or `elementAfter`.

## 0.7.0

### Minor Changes

- [#92](https://github.com/darioegb/plume-ui-react/pull/92) [`ed2ca95b67e623cc484e2deffc592583b9a4a58e`](https://github.com/darioegb/plume-ui-react/commit/ed2ca95b67e623cc484e2deffc592583b9a4a58e) Thanks [@darioegb](https://github.com/darioegb)! - Adds `Accordion` (with `AccordionItem`, `AccordionTrigger` and `AccordionContent`): a stack of headings that each show or hide a section, following the WAI-ARIA accordion pattern. Every trigger is a button inside a heading (`headingLevel`, `3` by default) with `aria-expanded` and `aria-controls`, and its panel is a region named by the trigger. <kbd>Enter</kbd> and <kbd>Space</kbd> toggle an item, the arrows, <kbd>Home</kbd> and <kbd>End</kbd> move between the triggers and a disabled one is skipped. With `type="single"` one item is open at a time (`collapsible` lets the user close it) and with `type="multiple"` any number; the open items live in `value` / `defaultValue` / `onValueChange`. The panel animates its height, a closed one is out of reach of the keyboard and of screen readers, and the animation stops with `prefers-reduced-motion`. It has the `outline`, `filled` and `unstyled` variants, three sizes and a color scheme, and an `icon` can replace the chevron.

  Adds `Skeleton`: a placeholder for content that is loading, with the `text` (one or several `lines`, the last one shorter), `rect` and `circle` shapes, a `width` and a `height`, and the `pulse` and `wave` animations. It is hidden from screen readers, so mark the container that holds it with `aria-busy`.

  Adds `ProgressBar`: a `progressbar` with `value` and `max` (kept in range), `valueText` for the text a screen reader reads, and `indeterminate` for a task of unknown length, which drops the value. It has the `solid`, `striped` (with `animated`) and `unstyled` variants, three thicknesses, two shapes and a color scheme, and `indicatorClassName` styles the bar in every variant.

## 0.6.0

### Minor Changes

- [#89](https://github.com/darioegb/plume-ui-react/pull/89) [`39df04e6e8d37fbe6b572615c5554784f688b45f`](https://github.com/darioegb/plume-ui-react/commit/39df04e6e8d37fbe6b572615c5554784f688b45f) Thanks [@darioegb](https://github.com/darioegb)! - Adds `Dropdown` (with `DropdownTrigger`, `DropdownMenu`, `DropdownItem`, `DropdownSeparator` and `DropdownLabel`): a menu of actions that follows the WAI-ARIA menu button pattern. The trigger opens it with a click, <kbd>Enter</kbd>, <kbd>Space</kbd> or the arrows; the arrows, <kbd>Home</kbd>, <kbd>End</kbd> and typing a few letters move between the items, <kbd>Esc</kbd> and <kbd>Tab</kbd> close it and give the focus back to the trigger, and a disabled item is skipped. Items can have an icon and a shortcut, be links (`href`) and keep the menu open (`closeOnSelect`). It has `elevated`, `outline` and `unstyled` variants and `sm`, `md` and `lg` sizes, opens on the side given by `placement` and flips or shifts to stay on the screen.

  Adds `Select` (with `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectOption` and `SelectGroup`): a select-only combobox for choosing one option or, with `multiple`, several. The focus stays on the trigger and the list is followed with `aria-activedescendant`; the arrows, <kbd>Home</kbd>, <kbd>End</kbd>, <kbd>PageUp</kbd>, <kbd>PageDown</kbd> and typing a few letters move through the options, and with the list closed typing changes a single value and <kbd>Backspace</kbd> removes the last option of a `multiple` select. An option can have an `icon`, which can be an image, and a `description`; the trigger shows the chosen option with its icon, or the chosen options as chips (`maxDisplay`, `display="text"` or a render function). It can be `searchable` (a search box filters the options, with an empty message), `clearable`, controlled or not (`value`, `defaultValue`, `onValueChange`, `open`, `onOpenChange`), disabled, read only, required and invalid, and it adds hidden inputs when it has a `name`, so it works in a plain form. It composes with `Field` and has the `outline`, `filled`, `underline` and `unstyled` variants of `Input`, three sizes, two shapes and a color scheme for the focus ring.

  Adds `Chip`: a compact element for a value that was entered or picked, such as a tag, a filter or an option of a `Select` that allows several. It can have an icon or an image and, with `onRemove`, a remove button named after the chip (`Remove Design`), and it has the `subtle`, `solid`, `outline` and `unstyled` variants, three sizes, two shapes and a color scheme. `classNames` styles its `icon`, `label` and `remove` parts. The `Select` uses it for the options of a `multiple` select.

- [#89](https://github.com/darioegb/plume-ui-react/pull/89) [`36227e7acba6ae5427bfebc554c9a65c5cd228f5`](https://github.com/darioegb/plume-ui-react/commit/36227e7acba6ae5427bfebc554c9a65c5cd228f5) Thanks [@darioegb](https://github.com/darioegb)! - Makes `variant="unstyled"` usable in the components whose parts could not take a class. `Checkbox`, `Radio` and `Toggle` take `inputClassName`, for the `<input>`, and `labelClassName`, for the text: until now `className` only reached the label that wraps the input, so Tailwind or Bootstrap could not style the control. `ToastProvider` takes `classNames` to style the `icon`, `content`, `title`, `description`, `action` and `dismiss` of the toasts, and `ModalContent` takes `backdropClassName` for the layer behind the dialog, which an unstyled `Modal` had no way to style. The `Modal` backdrop now keeps its position and its centering when it is unstyled, so it covers the screen without a class of your own.

## 0.5.0

### Minor Changes

- [#85](https://github.com/darioegb/plume-ui-react/pull/85) [`289c244b877b86b2d78fbbd47c5526c5349d4113`](https://github.com/darioegb/plume-ui-react/commit/289c244b877b86b2d78fbbd47c5526c5349d4113) Thanks [@darioegb](https://github.com/darioegb)! - Adds `Modal` (with `ModalTrigger`, `ModalContent`, `ModalHeader`, `ModalBody`, `ModalFooter` and `ModalClose`): a dialog built with no dependencies. The focus moves into it, stays inside while the user tabs and goes back to the trigger on close, the page behind doesn't scroll, and `Esc` and a click on the backdrop close it, only on the one on top when they are nested. It can be controlled with `open` and `onOpenChange`, is named by its header or an `aria-label`, and its body takes the focus when it scrolls so a keyboard user can reach it.

  Adds `Popover` (with `PopoverTrigger`, `PopoverContent` and `PopoverClose`): a panel that opens next to its trigger, with `placement`, `offset`, `flip` and `shift`, and `elevated`, `outline` and `unstyled` variants. It is a non-modal dialog: the focus moves into it and goes back to the trigger, `Esc` and a click outside close it, and the page behind keeps scrolling.

  Adds `Tooltip`: `<Tooltip content="Save"><Button /></Tooltip>`. It opens when the pointer rests on the element or when it takes the focus with the keyboard, describes the element with `aria-describedby` while it is open, never takes the focus, and closes with `Esc`, on blur or when the pointer leaves. The pointer can move onto the tooltip without it closing. It has `placement`, `offset`, `openDelay` and `closeDelay`, and `solid`, `outline` and `unstyled` variants.

  Adds `ToastProvider` and `useToast()`: toasts that are shown from any component below the provider with `toast`, `success`, `info`, `warning` and `error`. They are announced to screen readers without moving the focus (`error` is assertive), go away by themselves, stop their timer while the pointer is over them or the focus is inside, can have an action, and can be updated by id. The provider has nine `position`s (including the center ones), `duration`, `max` and `solid`, `subtle`, `outline` and `unstyled` variants. The status icons are optional and replaceable: `icons={false}` hides them, `icons={{ success: <MyIcon /> }}` replaces one, and a toast can set its own with `icon`.

## 0.4.1

### Patch Changes

- [#82](https://github.com/darioegb/plume-ui-react/pull/82) [`df3b3cea452373354373e2a769b5ed33802ed3e9`](https://github.com/darioegb/plume-ui-react/commit/df3b3cea452373354373e2a769b5ed33802ed3e9) Thanks [@darioegb](https://github.com/darioegb)! - `Icon` with a `label` no longer puts `role="img"` and `aria-label` on its wrapper. The SVG is hidden from assistive technology and the label is rendered as text that only screen readers get, which works in every screen reader and browser combination and needs no ARIA role.

## 0.4.0

### Minor Changes

- [#79](https://github.com/darioegb/plume-ui-react/pull/79) [`0488375b8e81e0ac89e740ea8e57040052daaad3`](https://github.com/darioegb/plume-ui-react/commit/0488375b8e81e0ac89e740ea8e57040052daaad3) Thanks [@darioegb](https://github.com/darioegb)! - Adds four presentation components: `Badge` (`solid`, `outline` and `subtle` variants, an optional status `dot`), `Card` (with `CardHeader`, `CardBody` and `CardFooter`; `elevated`, `outline` and `filled` variants), `Icon` (sizes and colors an SVG you bring, and hides it from screen readers unless it has a `label`) and `List` (with `ListItem`, `ListItemButton`, `ListItemIcon`, `ListItemText`, `ListSubheader` and `ListDivider`; `plain`, `bordered` and `filled` variants, bullets or numbers, selected and disabled buttons or links as rows). None of them needs JavaScript on the client, so they can be rendered in a Server Component. `Card` and `List` share their size with their parts through CSS variables instead of a context.

  Also adds the `tint-text` token of every color scheme (`--plume-color-<scheme>-tint-text`): text that keeps at least 4.5:1 on the `tint` and `tint-strong` backgrounds in light and dark mode, which `text` doesn't always do. The subtle `Badge` and the selected row of `List` use it.

### Patch Changes

- [#79](https://github.com/darioegb/plume-ui-react/pull/79) [`c8d6cdb62be5428b9c9b1b77df247f8d3e1b9ab7`](https://github.com/darioegb/plume-ui-react/commit/c8d6cdb62be5428b9c9b1b77df247f8d3e1b9ab7) Thanks [@darioegb](https://github.com/darioegb)! - Fixes `Checkbox`, `Radio` and `Toggle` inside a `Field`: the input had two `<label>` elements, the one of the Field and the one that wraps the control, which screen readers handle unevenly and axe reports as `form-field-multiple-labels`. The Field no longer ties its label to a control that has text of its own, and the input is named with the Field label followed by that text. A control with no text no longer wraps itself in an empty `<label>`.

- [#79](https://github.com/darioegb/plume-ui-react/pull/79) [`216904f1067fd8e4b5c9b6bfef87d92bec18a78c`](https://github.com/darioegb/plume-ui-react/commit/216904f1067fd8e4b5c9b6bfef87d92bec18a78c) Thanks [@darioegb](https://github.com/darioegb)! - Darkens the default `semantic.muted` color in light mode (`#71717a` to `#6e6e77`) and lightens it in dark mode (`#a1a1aa` to `#acacb5`). The placeholder of the `filled` variant of `Input`, `Textarea` and `DatePicker` is `muted` text over `surfaceMuted`, where it reached only 4.39:1 in light mode and 4.07:1 in dark mode, below the 4.5:1 that WCAG AA asks of text. A test now keeps `muted` at 4.5:1 or more on the background, the surface and the muted surface in both modes.

## 0.3.0

### Minor Changes

- [#76](https://github.com/darioegb/plume-ui-react/pull/76) [`87acb6e65b565d3cd71c295e0814d720277bd1cf`](https://github.com/darioegb/plume-ui-react/commit/87acb6e65b565d3cd71c295e0814d720277bd1cf) Thanks [@darioegb](https://github.com/darioegb)! - Adds the `borderStrong` semantic color and uses it for the boundary of form controls: `Input`, `Textarea`, the `DatePicker` field and the new `Checkbox`, `Radio` and `Toggle`. The default `border` was about 1.5:1 against white, and in dark mode it was the same color as the `filled` background, so the field boundary was hard to see or invisible. `borderStrong` keeps at least 3:1 against the background, surface and muted surface in light and dark mode (WCAG 1.4.11). The decorative dividers of `Tabs` and the `DatePicker` calendar keep using `border`.

  The default theme looks different: control borders are darker. If you customized `semantic.border` to change the border of inputs, set `semantic.borderStrong` instead. The `SemanticColors` type has a new `borderStrong` key, so a full `Theme` object needs it.

  `Field` is now a client component that gives its label an id, which `RadioGroup` uses to name itself.

- [#76](https://github.com/darioegb/plume-ui-react/pull/76) [`12c2c31ba7eeb51279fb94d1a46dd840f9d2eb49`](https://github.com/darioegb/plume-ui-react/commit/12c2c31ba7eeb51279fb94d1a46dd840f9d2eb49) Thanks [@darioegb](https://github.com/darioegb)! - Adds five form components: `Checkbox` (with an `indeterminate` state), `Radio`, `RadioGroup`, `Toggle` (a switch) and `Textarea`. `RadioGroup` owns the value, name, size, color scheme and state of its radios, and inside a `Field` it is named by the Field label. They render the native elements, so they work with forms, labels and the keyboard, and they accept what `Field` passes to its control (`id`, `aria-describedby`, `aria-invalid`, `disabled`, `readOnly`, `required`), so a `Field` can wrap them. `Checkbox` and `Radio` have a `solid` (default) and an `outline` variant, and a `RadioGroup` can set the variant of its radios. `Checkbox`, `Radio` and `Toggle` take their label as children and send `className` and `style` to the label that wraps the input, while `ref` points to the input. They also work with react-hook-form's `register`.

### Patch Changes

- [#76](https://github.com/darioegb/plume-ui-react/pull/76) [`25d397a464ceb3440542a98ee140bd0d2de64e30`](https://github.com/darioegb/plume-ui-react/commit/25d397a464ceb3440542a98ee140bd0d2de64e30) Thanks [@darioegb](https://github.com/darioegb)! - Fixes the calendar icon of `DatePicker`, which sat a few pixels below the center of the field (6px with `size="sm"`). The button now takes the height of the input instead of its own fixed height.

## 0.2.0

### Minor Changes

- [#73](https://github.com/darioegb/plume-ui-react/pull/73) [`36d1a6aaef8c7d61a6d36daca0a472bcf43ad451`](https://github.com/darioegb/plume-ui-react/commit/36d1a6aaef8c7d61a6d36daca0a472bcf43ad451) Thanks [@darioegb](https://github.com/darioegb)! - Components can be imported directly from React Server Components. The build used to drop every `'use client'` directive, so a Server Component importing `Tabs`, `Input` or `DatePicker` failed with `createContext is not a function` unless the app wrapped it in its own client boundary. The ESM build now emits one file per module and keeps the directive on the modules that need it, so `<ThemeProvider>` also works in a root layout, while `Button`, `Spinner`, `Field` and the utilities stay usable on the server. The stylesheet and the public API are unchanged, and importing a single component still leaves the rest out of the bundle.

### Patch Changes

- [#73](https://github.com/darioegb/plume-ui-react/pull/73) [`7099029b2ea81787f1cc46e0fc85b7246bbea7b1`](https://github.com/darioegb/plume-ui-react/commit/7099029b2ea81787f1cc46e0fc85b7246bbea7b1) Thanks [@darioegb](https://github.com/darioegb)! - `Tabs` and `Field` generate their ids with React's `useId` only. The module counter they fell back to is gone, since React 18 is the minimum supported version.

## 0.1.0

### Minor Changes

- [#68](https://github.com/darioegb/plume-ui-react/pull/68) [`340029560d2577b3aef8cb820ca327301d6c4cd1`](https://github.com/darioegb/plume-ui-react/commit/340029560d2577b3aef8cb820ca327301d6c4cd1) Thanks [@darioegb](https://github.com/darioegb)! - First release of `plume-ui-react`, the single package that replaces `@plume-ui-react/lib`, the per-component packages, `@plume-ui-react/core`, the hooks and the utilities. Every export keeps its name: import from `plume-ui-react` and the stylesheet from `plume-ui-react/styles.css`. Importing one component still leaves the rest out of the bundle. Module augmentation of `ColorPalette` now targets `plume-ui-react`, and `react`/`react-dom` >= 18 are required.
