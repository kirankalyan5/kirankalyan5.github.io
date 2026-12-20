---
title: One front door for an evaluation platform
short: One front door
order: 2
status: dev
period: October to December 2026
role: Designed it and built the prototype
stack: [React, Micro frontends, nginx, OpenID Connect]
summary: On the evaluation platform, subject matter experts and LLM judges score the answers of GenAI products. Over time it became separate apps with separate sign-ins. I designed one address and one sign-in for all of them, and a way for other teams to add their own apps.
decisions:
  - chose: One front door in front of two codebases
    rejected: Merge the code of the second app into the first
    why: People get one product without a rewrite, and each team keeps shipping its own code.
  - chose: The web server that was already there
    rejected: Module federation, a new gateway, a move to another account, a split of the backend
    why: Phase 1 changes what people see and nothing else. Each rejected option is a project of its own.
  - chose: Coding standards and review rules before outside contributions
    rejected: Open the repositories first and clean the code later
    why: Contributors and their coding agents read the rules in the repository, so reviewers do not repeat them in each pull request.
---

## The problem

Evaluation by experts was in one app, and LLM-as-a-judge evaluation was in another. Each had its own address and its own sign-in. More teams wanted to build evaluation tools, and each new tool would have added one more address and one more sign-in.

## The design

- One address. A front door sends each path to the app that owns it. These are route-based micro frontends.
- One sign-in. A person signs in one time. The front door gives each app a short-lived signed token.
- One header. The apps share a header, so they read as one product.
- One template. A template adds a new app at its own path.

I kept a decision log through the design: 42 decisions, each with the rejected options.

## Opening it to other teams

I wrote a contribution model with three routes:

1. Change an existing app through a pull request.
2. Add an incubator app that its own team owns and deploys.
3. Ask the core team for the change.

Before the first route opened, I wrote coding standards for the frontend: agent rules, conventions, shared skills, git hooks and CI checks. They merged with 2,395 tests passing.

## Where it stands

Designed and prototyped. The first app runs in the development environment, inside the shared header and behind the single sign-in.

It is not in production yet. The route for incubator apps is designed, and no team has used it so far.
