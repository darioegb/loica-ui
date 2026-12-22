---
'@loica-ui/react': patch
---

Fix the per-component stylesheets (`@loica-ui/react/css/<name>.css`) so a dependency imported again later no longer overrides the sheets that build on it. Each sheet now lives in a sublayer of `loica` (`loica.d0`, `loica.d1`...) as deep as its imports, so a component's own rules win over those of the components it renders in whatever order the app imports them. For example, the previous and next buttons of the Paginator are 40px wide again when the app imports `paginator.css` before `tabs.css`.
