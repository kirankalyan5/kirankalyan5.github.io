# Design

The design rules of the site. Read it before you change a colour, a size, the type, the layout or motion.

## The concept

The site is an engineering drawing set. Each page is a sheet with a number. A figure has a number and a title. A part has a number, a name and a state. The blueprint theme is the default, and the paper theme is the second theme.

A device from a drawing is on the site only when it carries information: a figure number points to a figure, a dashed outline marks planned work, a dimension line shows a length of time. Do not add a drawing device as decoration.

## Tokens

All colours, type sizes and widths are custom properties in `app/globals.css`.

| Group   | Tokens                                                                  |
| ------- | ----------------------------------------------------------------------- |
| Surface | `--paper`, `--surface`, `--grid-*`, `--portrait-*`                      |
| Text    | `--ink`, `--ink-2`                                                      |
| Lines   | `--line`, `--line-soft`, `--draft`                                      |
| Accent  | `--cobalt`, `--cobalt-wash`, `--redline`                                |
| State   | `--live`, `--dev`, `--planned`, each with a `-wash`                     |
| Type    | `--font-sans`, `--font-mono`, `--step-*`                                |
| Layout  | `--page`                                                                |

- A new colour is a new token in both themes, with a contrast of 4.5 to 1 or more for text.
- The site has one accent colour. A state colour is only for a state.
- Do not add a font. The sans family is for text and headings, and the mono family is for labels, numbers and code.

## Layout

- The content has one maximum width, `--page`. A sheet starts with a `SheetHead`, and a figure starts with a `FigHead`.
- A layout uses grid or flex with relative units. A fixed width in pixels breaks the 375 px screen.
- A long table becomes a list of cards on a small screen, or it closes behind a control.
- Detail is closed at first when it is long. The parts list of the system drawing is an example.

## Motion

- The title sheet has one load sequence. Other sheets have none.
- Motion answers an action of the visitor: a sheet turns, a row lights, a list opens.
- Every animation and transition stops for `prefers-reduced-motion: reduce`.
- Do not add a fade or a slide to each section when it scrolls into view.

## Themes and screens

Check each change in four views: blueprint and paper, each at desktop width and at 375 px. Take a second look after a theme change, because the first frame can be in the middle of the transition.

## Accessibility

- Each interactive element has a visible focus state and works with the keyboard.
- An image that carries meaning has a text alternative. A decorative mark has `aria-hidden="true"`.
- Colour is never the only sign of a state. A state also has a label.
- Headings follow the order of the page: one `h1`, then `h2`, then `h3`.

## Patterns to avoid

| Pattern                                                        | Why                                                              |
| -------------------------------------------------------------- | ---------------------------------------------------------------- |
| A label in capital letters above every heading                 | It is decoration. A figure number does the job where one exists. |
| Identical rounded cards with a soft shadow                     | The drawing set uses lines and plates, not floating cards.       |
| A gradient as decoration                                       | The grid of the sheet is the background.                         |
| A second accent colour                                         | One accent keeps the drawing readable.                           |
| An arrow at the end of a link, or dots between items of a line | They are habits of templates. A link is underlined.              |
| An emoji or a stock icon set                                   | The marks of the site are drawn for it.                          |
| A big number with a small label, as the only content of a block | Use it only when the number is a result with a source.           |
| Text inside an image                                           | A reader and a search engine cannot read it.                     |
| Motion with no rule for reduced motion                         | Some visitors cannot use the site with motion.                   |
