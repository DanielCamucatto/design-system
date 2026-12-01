# design-system · SCSS foundations

The foundation layer of a design system in **Angular + SCSS**: design tokens, a reset, and a grid/flex layout system that any component library can build on.

## Structure

```
src/app/design/scss/
├── abstracts/   # tokens: color palette, colors, variables, mixins
├── base/        # reset, defaults, flex system, grid system
├── layout/      # grid and navbar layouts
└── main.scss    # single entry point
```

- **Tokens first**: colors and spacing defined once in `abstracts/` and reused through variables and mixins
- **Layout utilities** built on CSS Grid and Flexbox (`_system-grid.scss`, `_system-flex.scss`)
- **Layered architecture** (abstracts → base → layout), so it scales without specificity fights
- One import (`main.scss`) to use the whole system in any Angular app

## Stack

Angular · SCSS · CSS Grid · Flexbox

## Running locally

```sh
npm install
npm start   # http://localhost:4200
```
