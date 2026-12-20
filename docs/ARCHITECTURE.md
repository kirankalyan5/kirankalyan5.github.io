# Architecture

This document says how the site is built and where each kind of change goes. Read it before you add a page, a route, a content file or a script.

## The site in short

The site is a Next.js app (App Router). `next build` exports it as static files in `out/`, and GitHub Pages serves those files. There is no server at run time, no database and no analytics. A page makes requests to its own origin only.

## The drawing set

The site is an engineering drawing set. Each page is one sheet with a number.

| Sheet         | Route                        | Source                                         |
| ------------- | ---------------------------- | ---------------------------------------------- |
| 01 Home       | `/`                          | `app/page.tsx`                                 |
| 02 Experience | `/experience/`               | `app/experience/page.tsx`                      |
| 03 Skills     | `/skills/`                   | `app/skills/page.tsx`                          |
| 04 Work       | `/work/` and `/work/<slug>/` | `app/work/page.tsx`, `app/work/[slug]/page.tsx` |
| 05 About      | `/about/`                    | `app/about/page.tsx`                           |
| 06 Next       | `/next/`                     | `app/next/page.tsx`                            |

`SHEETS` in `content/site.ts` is the list of the sheets. The header, the drawing index, the command palette, the sitemap and `llms.txt` read it. To add a sheet, add it to `SHEETS` first.

The title sheet has this order: the hero with the whole career, the career to scale, the current platforms, the case studies, the contact routes and the drawing index. The whole career comes before the current role.

## Where the text is

| File                 | Holds                                                                                |
| -------------------- | ------------------------------------------------------------------------------------ |
| `content/site.ts`    | The name, the opening lines, the links, the sheets, the numbers of the title sheet    |
| `content/profile.ts` | Roles, skills, projects, education and the principles                                 |
| `content/system.ts`  | The parts of the system drawing on the title sheet                                    |
| `content/resume.ts`  | The text of the one-page resume                                                       |
| `content/work/*.md`  | One case study in each file: front matter and a markdown body                         |

A page file holds the lede of its sheet and short interface labels. All other text is in `content/`.

## From content to the reader

1. A content file exports data.
2. A page or a component reads the data and renders it.
3. `lib/markdown.ts` reads the same data and makes a markdown copy of each sheet. The route `app/<sheet>/index.md/route.ts` serves the copy. `app/llms.txt/route.ts` serves the list of the copies.
4. `next build` writes the pages and the copies to `out/`.

A change to what a sheet says must reach the markdown copy in the same change. If the page file holds the text (a lede, a heading), change `lib/markdown.ts` also.

## Server components and client components

A component is a server component unless it needs the browser. A client component starts with `'use client'`. The client components are the ones that react to the visitor: the theme toggle, the command palette, the system drawing, the career scale, the skills board, the counters and the portrait.

`lib/status.ts` and `lib/sheets.ts` have no Node.js imports, so client components can use them. `lib/content.ts` reads files and runs at the build only.

## Values that change with the date

- The count of years. `yearsOfWork` in `content/site.ts` counts full years from January 2014. `<Years />` and `<ThisYear />` in `components/Years.tsx` show the count at the date of the visit. `YEARS` holds the count at the build, for text that the browser cannot change.
- The build month. `next.config.mjs` sets `NEXT_PUBLIC_BUILD_MONTH`, so the server and the browser start from one value.
- The deploy workflow builds the site again on the first day of each month, so the fixed copies follow the count.

## The email address

The address is in two parts in `content/site.ts`. `components/EmailLink.tsx` joins them in the browser. The built pages, the markdown copies and `llms.txt` do not hold the address. The resume PDF holds it.

## Files that a script makes

| Command                           | Makes                                        | From                                                          |
| --------------------------------- | -------------------------------------------- | ------------------------------------------------------------- |
| `npm run resume`                  | `public/resume/Kiran_KalyanKumar_Resume.pdf` | `content/resume.ts`, `content/profile.ts`, `content/site.ts`  |
| `npm run share-image`             | `public/share.png`                           | `content/site.ts` and the portrait                            |
| `node scripts/build-portrait.mjs` | `public/portrait/*.webp`                     | The source image that the script names                        |

The first two commands start Chrome without a window. The resume script stops if the PDF is not one page. Run them again after you change text that they use.

## Checks

| Command              | Checks                                                                                                         |
| -------------------- | -------------------------------------------------------------------------------------------------------------- |
| `npm run guard`      | The source, against the forbidden patterns in `scripts/guard/rules.mjs`                                        |
| `npm run test:guard` | The guard itself                                                                                               |
| `npm run typecheck`  | The types                                                                                                      |
| `npm run build`      | That every page builds                                                                                         |
| `npm run check`      | The built site: its text, personal data, extra terms, and the size of the first-load JavaScript (limit 220 KB) |
| `npm run verify`     | All of the above, in that order                                                                                |

The git hooks in `.githooks/` run the same checks: the guard and the type check before a commit, the build and the site check before a push. `npm install` turns the hooks on.

## Deploy

`.github/workflows/deploy.yml` runs the checks and the build for a pull request. For a push to `main` it also publishes `out/` to GitHub Pages.
