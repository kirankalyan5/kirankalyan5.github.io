# Conventions

How to name, structure and write code in this repository. Read it before you add a file, write a component, write CSS or write a commit.

## Files and names

- A component is one file in `components/`, in PascalCase, with one named export of the same name: `components/CareerScale.tsx` exports `CareerScale`.
- A helper is in `lib/`, in camelCase. A content file is in `content/`.
- A script is in `scripts/`, as an `.mjs` file that Node.js runs without a build step.
- Use the `@/` alias for an import from another folder. A script cannot use the alias, so it uses a relative path.
- Use named exports. A default export is only for a file where Next.js needs one: a page, a layout, the sitemap, the robots file.

## TypeScript

- Do not use `any`. Use the type of the data, `unknown` with a check, or a generic.
- Do not use `@ts-ignore` or `@ts-nocheck`. `@ts-expect-error` is allowed with the reason on the same line.
- Give each content file a type for its data, and export the type next to the data.
- A constant that more than one file reads is in `content/site.ts` or `content/profile.ts`, not in a component.

## Components

- A component is a server component unless it needs the browser. Add `'use client'` only then.
- A component renders data. It does not hold the text of the site. Text that a visitor reads is in `content/`, except the lede of a sheet and short interface labels.
- Before you write a component, look in `components/` for one that does the job: `Sheet`, `SheetHead`, `FigHead`, `SheetLink`, `StatusTag`, `Years`, `EmailLink`, `CountUp`.
- Use `SheetLink` for a link to another sheet, so that the sheet turns. Use a plain `<a>` for a link to another site.
- An inline `style` is only for a value that comes from data, such as the width of a segment of the career scale.
- An interactive element has a visible focus state and works with the keyboard.

## CSS

- `app/globals.css` has the tokens, the base styles and the shared parts. `app/sheets.css` has the styles of each sheet.
- Use the tokens for colour, type and size: `var(--ink)`, `var(--step-1)`. A colour literal is allowed in the token blocks of `app/globals.css` only.
- Class names follow the pattern `block__part--variant`.
- Each rule that moves or fades something has a rule for `prefers-reduced-motion: reduce`.
- Check each change in both themes, at desktop width and at 375 px.

## Content data

- One name for one thing. The terms are in `docs/WRITING.md`.
- A date is a year and a month, as `2026-08`. The page formats it.
- The count of years is never a fixed number. In a page, use `<Years />`. Where the browser cannot change the text, use `YEARS` from `content/site.ts`.
- A part of the system drawing has a `brief` (one plain line, in the box) and a `does` (the parts list). A planned part has no `stack`.
- A change to what a sheet says reaches `lib/markdown.ts` in the same change.

## Comments

- A comment gives the reason, not a description of the code. Write one when the reason is not visible in the code.
- Each exported function, component and constant has a short doc comment that says what it is for.
- A comment does not say how or with which tool the code was written.

## Privacy and security

- No secret, token or password in the repository. The site needs none.
- No personal data other than what the owner chose to show. The full email address is not in a page, a markdown copy or `llms.txt`.
- No request to another origin: no analytics, no third-party script, no font from another host.
- `dangerouslySetInnerHTML` is used in two places, for the script that sets the theme before the first paint and for the structured data of the title sheet. Do not add a third.
- Browser storage holds one key, `theme`. Do not store anything else.

## Performance

- The first-load JavaScript stays under 220 KB compressed. `npm run check` measures it.
- Do not add a dependency for something that a few lines of code or CSS can do.
- Fonts are in the bundle (`@fontsource-variable`). Images have a width and a height.

## Forbidden patterns

`npm run guard` checks the patterns that a script can find. The list is `scripts/guard/rules.mjs`.

| Pattern                                                              | Do this                                                               |
| -------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `any`, `as any`                                                      | Use the type of the data, `unknown` with a check, or a generic.       |
| `@ts-ignore`, `@ts-nocheck`, `@ts-expect-error` with no reason       | Correct the type, or give the reason on the same line.                |
| `from '../...'` in `app/`, `components/`, `lib/` or `content/`       | Use the `@/` alias.                                                   |
| `export default` in `components/`, `lib/` or `content/`              | Use a named export.                                                   |
| `console.log`, `console.debug`, `console.info`                       | Remove it.                                                            |
| A request to another origin, a third-party script or a remote font   | Keep the site on its own origin.                                      |
| Browser storage outside the theme code                               | Do not store it.                                                      |
| `dangerouslySetInnerHTML` in a new place                             | Render the content as text.                                           |
| A colour literal in a component or in `app/sheets.css`               | Use a token from `app/globals.css`.                                   |
| A fixed count of years, such as a number in front of "years"         | Use `<Years />` or `YEARS`.                                           |
| A full email address                                                 | Keep the two parts in `content/site.ts`.                              |
| A long dash, or an arrow in the text of a link                       | Use a comma, a full stop or parentheses. A link needs no arrow.       |
| A filler word or a phrase that announces a job search                | Give the fact in plain words. See `docs/WRITING.md`.                  |

## Commits and pull requests

- The subject is in the imperative, starts with a capital letter, has no full stop and is 72 characters or fewer: `Add the career scale to the title sheet`.
- The body says why, when the subject does not.
- A commit has one author and no co-author trailer.
- One purpose for each commit and each pull request.
- A commit message does not contain a name that must stay out of the site.
- Do not commit `out/`, `.next/` or `node_modules/`. Do commit `public/resume/` and `public/share.png` when a script makes them again.
- Do not skip a hook with `--no-verify`. Correct the cause.
