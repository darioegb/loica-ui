---
'@loica-ui/react': minor
---

`Select` takes `className` and `style`. They go to the `SelectTrigger` it draws for `options`, so a width class or a CSS variable such as `--field-min-width` needs no wrapper `div` or global CSS. With a `SelectTrigger` of your own as a child they have no effect: give it the class there.
