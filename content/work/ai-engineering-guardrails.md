---
title: AI-assisted engineering with guardrails
short: Engineering practice
order: 4
status: in-use
period: 2025 to 2026
role: Led it, and wrote much of it
stack: [Coding agents, Agent skills, Spec-driven development, CI checks]
summary: My teams use coding agents day to day. I put the rules where the agents and the engineers both read them, which is in the repositories.
decisions:
  - chose: Rules that live in the repository
    rejected: A wiki page that no agent reads
    why: An agent follows what it finds next to the code. So does a new engineer.
  - chose: An AI review that runs silently first
    rejected: Comments on every pull request from the first day
    why: The review must first show that its findings are useful. It comments only after that. If the findings are not useful, it stops.
---

## What exists

- Agent skills. Reusable skills and a light governance model, used day to day in more than 15 repositories by several squads.
- Coding standards. For one product repository I wrote the agent rules, conventions, shared skills, git hooks and CI checks. They merged with 2,395 tests passing. Two of the rules: a coverage bar on new and changed code, and a short list of cases where an agent must stop and ask.
- Spec-driven development. The team completed a two-week cohort. The squads then built a new platform capability spec-first.
- AI security testing. Prompt injection regression tests run on GenAI tasks in the CI/CD pipeline, as a platform capability. A principal engineer led the technical work.

## What is planned

An automated first review on every pull request. Scripted checks run first. An AI review then runs silently until we measure its precision. A human still approves each pull request.

This review is a plan. Nothing of it is built yet.
