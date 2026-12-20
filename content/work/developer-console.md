---
title: An internal developer console for a GenAI platform
short: Developer console
order: 1
status: live
period: September to December 2026
role: Built it myself
stack: [Next.js 16, React 19, TypeScript, OpenID Connect]
summary: Product teams could not see what the platform offered without reading its code or asking an engineer. I built one place to find a capability, read how it works and run it.
decisions:
  - chose: Sign-in on the server, with the company identity provider
    rejected: Tokens held in the browser, or the sign-in of another product
    why: No token sits in the browser. The console serves staff only and has its own address, so it does not depend on the sign-in of another product.
  - chose: A console that reads from the platform and keeps no data of its own
    rejected: Quizzes, progress tracking, prompt editing, a backend with its own store
    why: The console only shows what the platform has. It has no data of its own to synchronize.
  - chose: Build the first version myself, outside the capacity of the squads
    rejected: Wait for a place in the quarterly plan
    why: The console had no place in the plan yet. A version that people could use showed its value, and the console joined the plan soon after.
---

## The problem

The platform offers many GenAI tasks. Each task has versions, agents and tools. A team that wanted to use one had two options: read the service code, or ask in a channel and wait.

## What I built

- A catalog of the GenAI tasks, grouped by capability, with search and filters
- A docs hub that opens without a sign-in
- A workspace that runs a task the way a product calls it
- A run inspector that shows what happened in a run, and where each value came from
- Run history, and a view that compares two runs field by field
- A local mode: one command starts the console against a service on your own machine

## How I built it

I wrote it hands-on with coding agents, next to the management work: 94 commits between September and December 2026. The stack is Next.js with React and TypeScript.

## Where it stands

The console went to production in December 2026, behind staff sign-in. It is open to contributions, so that other teams can add the personas and examples that are missing.

I have no usage numbers yet, so I make no claim about adoption.
