# Writing

How to write the text of the site. Read it before you write or change a line that a visitor reads.

The reader is an engineer or a manager from another company. The reader does not know the employer, its products or its words. English is often a second language for the reader. The rules follow Simplified Technical English (ASD-STE100) in a light form.

## Where a claim comes from

- Each claim on the site comes from the owner. Do not add a fact, a number, a date or a name that the owner did not give.
- If a number is missing, leave the number out. Do not estimate it.
- A claim keeps its strength. Do not change "designed and prototyped" into "delivered", or "planned" into "started".

## The state of work

Each piece of work has one state, and the site shows it in the same words everywhere.

| State          | Meaning                                                           |
| -------------- | ----------------------------------------------------------------- |
| In production  | People use it in the production environment.                      |
| In use         | A practice or a rule that a team follows now.                     |
| In development | It runs in a development environment. It is not in production.    |
| Planned        | It is not built. Say "planned", and give the year if it is known. |

## What must stay out

- Internal product names, repository names, ticket numbers and internal addresses. Use a generic name: "an internal developer console", "the evaluation platform".
- Names of people other than the owner. Use the role: "a principal engineer".
- Team sizes, usage figures, costs and plans that the owner did not approve for the site.
- A plan that is not approved, such as a spec that is in review.
- Phrases that announce a job search.
- How the site was made.

If you are not sure that a line is public, ask the owner. Do not publish it.

## Sentences

- One idea in each sentence. A sentence has 25 words or fewer.
- Use the active voice and name the actor: "The API gateway sets the quotas", not "Quotas are set at the gateway". The passive voice is correct when the actor is not known or not important.
- Use the simple present and the simple past. Keep a compound tense only when it carries meaning, as in "no team has used it so far".
- Use a verb for an action: "analyse the log", not "perform an analysis of the log".
- Use one plain verb in place of a phrasal verb: "start", not "set up" or "kick off". "Add", not "plug in".
- Do not use a semicolon. Write two sentences.
- Keep each hedge. "May" does not become "does".
- Use a list for three or more steps or parts. Do not start each item with a bold label.

## Words

- Give the fact. Do not add a word that praises it: no "seamless", "robust", "powerful", "cutting-edge" or "passionate".
- Use the plain word: "use", not "leverage". "Important", not "crucial". "Many", not "a myriad of".
- Do not use a figure of speech where a plain word exists: "the rejected options", not "the options that lost".
- Use sentence case in headings.
- Do not use a long dash or an emoji. Use straight quotes.
- Do not put an arrow at the end of the text of a link.

## One name for one thing

Use the term in the left column. Do not rotate between the words in the right column.

| Use                     | Not                                                |
| ----------------------- | -------------------------------------------------- |
| product team            | consumer team, client team, tenant                 |
| sign-in                 | login, log-in                                      |
| front door              | gateway page, entry portal                         |
| shared evaluation hub   | evaluation portal, evaluation suite                |
| evaluation by experts   | human evaluation, manual review                    |
| LLM-as-a-judge          | LLM as judge, model grading                        |
| LLM judge, jury         | grader, panel                                      |
| GenAI task              | flow, job (a batch job is the exception)           |
| coding agent            | AI assistant, bot                                  |
| squad                   | team, when the text means one squad                |
| sheet                   | page, when the text is about the drawing set       |
| part                    | box, component, when the text is about the drawing |
| micro frontend          | microfrontend, micro-frontend                      |
| pull request            | PR, merge request                                  |

Define a technical term at its first use when a reader from another company can miss it: "the Model Context Protocol (MCP)", "a consumer (a product that calls the platform)".

## Examples

| Before                                                          | After                                                      |
| --------------------------------------------------------------- | ---------------------------------------------------------- |
| Quotas are set at the API gateway.                              | The API gateway sets the quotas.                           |
| A template lets a new app plug in.                              | A template adds a new app at its own path.                 |
| It has nothing of its own to keep in step.                      | It has no data of its own to synchronize.                  |
| Human evaluation lived in one app and LLM-as-judge in another.  | Evaluation by experts was in one app, and LLM-as-a-judge evaluation was in another. |
| The review has to earn its place.                               | The review must first show that its findings are useful.   |

## How to check

1. Read the changed text aloud. A sentence that needs two breaths is too long.
2. Run `npm run build` and `npm run check`. The check refuses long dashes, filler words, job-search phrases, personal data and the extra terms of the owner.
3. Read the markdown copy of the sheet in `out/`. It must say the same as the sheet.
