---
'@loica-ui/react': major
---

React 19 is the minimum, and every component takes `ref` as a prop instead of using `forwardRef`. See [Upgrading to 2.0](https://github.com/darioegb/loica-ui/blob/main/apps/docs/stories/upgrading-2-0.mdx).

- `peerDependencies` of `react` and `react-dom` go from `>=18` to `>=19`.
- The `ref` goes to the same element as before. The `<Name>Props` types now include `ref`, so a wrapper that spreads them passes it on with no `forwardRef`.
- The components have no `displayName`, and are plain functions and not `ForwardRefExoticComponent`s.
