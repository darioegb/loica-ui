<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": false` in the root `turbo.json` or `turbo.jsonc` to opt out; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->

# Loica UI React

A React component library themed with CSS variables, published as a single package, `@loica-ui/react`. pnpm and
Turborepo monorepo. Answer the user in the language they write in; code, docs, commits and pull requests are in
English.

## Where things are

- `packages/react/src/components/<category>/<name>/`: a component, with its CSS module, `index.ts`,
  `stories/` and `tests/`. The other folders of `src` are `theme/`, `locale/`, `link/` (the `LinkProvider`), `hooks/`, `utils/` and
  `overlay/` (the internal primitives of the overlays: `useLayer`, `useDismiss`, `Portal`, `joinClasses`, `hasPart`...).
- `packages/react/scripts/`: build-time code (tokens, Tailwind theme, breakpoints) and the checks that `lint`
  and `build` run.
- `apps/docs`: Storybook. The guides are the MDX files of `apps/docs/stories`; the component stories live with the
  components. The `*.generated.json` files of `apps/docs/src` are written by `apps/docs/scripts` on `dev`, `lint` and
  `build`; don't edit them by hand. After `storybook build`, `generate-seo.mjs` writes the title and meta tags of
  `index.html`, `robots.txt` and `sitemap.xml` into `storybook-static`; the social image is `public/og-image.png`.
  The cards of the Components overview take their picture from `apps/docs/src/component-previews.tsx`, which every
  new component needs an entry in.
- `apps/example-vite`, `apps/example-next-app`: the two example apps, in the workspace with `workspace:^`, so a new
  component gets its demo in the same pull request. They read the built `dist`, as a user does: `pnpm dev:vite` and
  `pnpm dev:next` rebuild the package as you change it, and `pnpm check:examples` builds both against the packed
  package. StackBlitz and the Vercel demo take the published version, and update with each release.
- `packages/{eslint-config-custom,prettier-config,tailwind-config,tsconfig}`: the shared configs.
- `scripts/new-component.mjs` and `scripts/component-templates/`: the component scaffold.
- The roadmap lives in the open issues of the repository, each in a milestone (`1.1`, `1.x`, `2.0`), not in a file.
  `apps/docs/stories/roadmap.mdx` gives only the direction and links the milestones, so it doesn't list issues.

## Rules

- Read [AUTHORING.md](AUTHORING.md) before you add or change a component: it is the contract every component follows
  (props, parts, `unstyled`, texts, stories, `'use client'`). [CONTRIBUTING.md](CONTRIBUTING.md) has the commit and
  branch conventions. Read the section you need rather than the whole file, and don't re-derive from the code a
  convention these files already state.
- Create a component with `pnpm new:component <Name> <category> [--compound]`, never by copying another one: it
  registers the component in `src/index.ts`, `src/tests/index.spec.ts` and the root README. Then look at a similar
  component and reuse the components and parts that already exist instead of writing new markup.
- Keep the lists of components in alphabetical order: `src/index.ts`, `src/tests/index.spec.ts`, the two READMEs and
  the dependencies of the per-component CSS.
- Don't add comments that explain what the code does. A comment says why, only when the code can't; the reasoning of
  a change goes in the commit and the pull request.
- Commits, branches and pull requests are in English and follow Conventional Commits. A change to the published
  package needs a changeset (`pnpm changeset`): `patch` for a fix, `minor` for something new, and `major` for a
  breaking change as [Public API](apps/docs/stories/public-api.mdx) defines it, which waits for a major release.
- If a rule here or in AUTHORING.md turns out wrong or incomplete, fix the document in the same change.

## While you work

- Run the narrowest check while iterating: `pnpm --filter @loica-ui/react exec vitest run <path>` for a spec,
  `pnpm --filter @loica-ui/react exec eslint <file>`, `pnpm --filter @loica-ui/docs check:api` for the JSDoc,
  `pnpm --filter @loica-ui/docs check:a11y --url http://localhost:6006 <name>` for the stories you touched,
  against the running `pnpm dev`. Leave the full commands below for the end.
- `pnpm dev` starts Storybook on port 6006.
- Skip `.claude/worktrees/` (full copies of the repository), `node_modules`, `dist`, `coverage`, `storybook-static`,
  the `*.generated.json` and `pnpm-lock.yaml` when you search or read.

## Before opening a pull request

```sh
pnpm lint            # eslint, stylelint, the story and guide snippets, the API reference
pnpm test:coverage   # CI fails under 90 % coverage
pnpm build           # includes the 'use client' check
```

CI also runs `pnpm --filter @loica-ui/react check:package` (publint and attw) and `check:size` after the build, and, when the
package or the docs change, `pnpm --filter @loica-ui/docs check:a11y --shard <n>/2` on the static Storybook
(`pnpm build:docs`). The first run needs a browser: `pnpm --filter @loica-ui/docs exec playwright install chromium`.
The docs deploy to GitHub Pages with each release, and with a merge that only changes the docs when no changeset is
pending (see CONTRIBUTING.md).

What these check, so a failure is easy to place:

- `packages/react/scripts/check-story-snippets.mjs`: every "Show code" of a story and every `tsx` block of a
  guide compiles against the public API. Sample names a snippet uses without defining go in its `PLACEHOLDERS` or
  `DATA`.
- `apps/docs/scripts/check-api.mjs`: every own prop and every exported part has a JSDoc description.
- `apps/docs/scripts/check-a11y.mjs`: every story has no axe violation in light and dark mode. What keeps a story
  measurable is in AUTHORING.md, under the story rules.
- `apps/docs/scripts/check-popups.mjs`: on every docs page no ancestor of an example makes a containing block for
  `position: fixed` (a transform, a filter, a containment), and the popup of the DatePicker and the TimePicker opens next
  to its trigger. Storybook wraps the examples in a box with a transform and has moved it between releases; the rule of
  `.storybook/preview-head.html` that removes it matches by what the box holds, not by its depth.
- `apps/docs/scripts/check-visual.mjs`: the `Default` and `Variants` story of every component, in light and dark mode,
  rendered in the static Storybook of the base (the first parent of the PR merge) and of the PR on the same runner, and
  compared byte by byte, except for the anti-aliasing noise of a rounded corner (at most 100 pixels, by 2 levels). A difference fails unless the PR has the `visual-change` label; there are no baselines to
  update. `--base <folder>` is the static build to compare with, and words filter the stories. The two stories are
  what gives a component visual coverage, so keep both (see AUTHORING.md).
- `packages/react/scripts/check-bundle-size.mjs`: the gzipped size of the cases of the "What it costs" table of Why Loica
  (JS with esbuild, CSS following the `@import`s), against the ceilings of `bundle-budget.json`, which are the measure
  plus 5 %. A PR that grows past one fails; if the growth is on purpose, `pnpm --filter @loica-ui/react check:size --write`
  raises the ceilings and rewrites that table, and the new budgets go in the commit.
- `packages/react/scripts/check-client-directives.mjs`: `'use client'` is on exactly the modules that need it.
- `src/tests/index.spec.ts` and `src/tests/token-names.spec.ts`: the list of exports and of `--loica-*` variables, so a rename is
  always on purpose.
- `src/tests/server.spec.tsx`: every component renders with `renderToString` in a Node environment, inside and outside a
  `ThemeProvider`, and every exported component needs a case there.
- `src/tests/unread-tokens.spec.ts`: every token of the default theme is read by some component or waits for the next major
  in `KEPT_UNTIL_NEXT_MAJOR`.
