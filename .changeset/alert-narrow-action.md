---
'@loica-ui/react': patch
---

In a narrow container, the action of an `Alert` goes under the text instead of squeezing it. The `Alert` now wraps its row: when the text would be left narrower than `8rem` beside the action, the action moves to a second line, and the dismiss button follows it to the end of that line. It does this with no container query, so an `Alert` that has no width of its own (in a flex row, a column with `align-items: start` or a fixed banner) does not collapse. A wide `Alert` looks as it did, and the `Alert` page has a new `NarrowContainer` story.
