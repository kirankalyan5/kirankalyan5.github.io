# Contributing

This repository holds a personal site. The owner makes the changes. This file says how to run the site and which checks a change must pass.

## Run the site

You need Node.js 24 or later.

```bash
npm install
```

```bash
npm run dev
```

`npm install` also turns on the git hooks in `.githooks/`.

## Before you change something

| The change                                    | Read                    |
| --------------------------------------------- | ----------------------- |
| A page, a route, a content file or a script   | `docs/ARCHITECTURE.md`  |
| Code, CSS, names or a commit                  | `docs/CONVENTIONS.md`   |
| Text that a visitor reads                     | `docs/WRITING.md`       |
| Colour, type, layout or motion                | `docs/DESIGN.md`        |

## Checks

One command runs every check:

```bash
npm run verify
```

It runs these steps in order and stops at the first failure.

| Step                 | What it checks                                                           |
| -------------------- | ------------------------------------------------------------------------ |
| `npm run guard`      | The source, against the forbidden patterns in `scripts/guard/rules.mjs`  |
| `npm run test:guard` | The guard itself                                                         |
| `npm run typecheck`  | The types                                                                |
| `npm run build`      | That every page builds                                                   |
| `npm run check`      | The built site: its text, personal data and the size of the JavaScript   |

Then open the changed sheets in a browser. Look at both themes, at desktop width and at 375 px.

## Git hooks

| Hook         | Runs                                                           |
| ------------ | -------------------------------------------------------------- |
| `pre-commit` | The guard on the staged changes, then the type check           |
| `commit-msg` | The format of the commit message                               |
| `pre-push`   | The tests of the guard, the build and the check of the built site |

If a hook fails, correct the cause. Do not skip a hook with `--no-verify`.

## Files that a script makes

Run these commands again after you change the text that they use. Both start Chrome without a window.

```bash
npm run resume
```

```bash
npm run share-image
```

## Commits

The format is in `docs/CONVENTIONS.md`, "Commits and pull requests". The subject is in the imperative, with a capital letter, no full stop and 72 characters or fewer.
