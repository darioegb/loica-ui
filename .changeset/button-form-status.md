---
'@loica-ui/react': major
---

A `Button` with `type="submit"` inside a `<form>` whose `action` is a function, or a Server Action, is `loading` while the action is pending, as `useFormStatus` reports it. A `loading` you set wins, so `loading={false}` keeps a submit Button as it was. Forms with `onSubmit` and Buttons of another `type` are not affected. The Forms guide has a new section on form actions, with a Server Action in Next.js. See [Upgrading to 2.0](https://github.com/darioegb/loica-ui/blob/main/apps/docs/stories/upgrading-2-0.mdx).
