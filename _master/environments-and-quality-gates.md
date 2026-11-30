---
title: Environments and quality gates
part: Practice
order: 7
summary: Where tests run, and which checks must pass before a change moves on. Enlarge the inner loop, keep environments disposable and make every stage a gate.
tool_types: [Test Rutime, Integration, E2E, Performance]
---

A test strategy says *what* to verify. Environments and gates decide *where* and *when*. Get them right and quality checks stop being a phase at the end and become part of everyday work.

## The inner loop and the outer loop

- The **inner loop** is what a developer does between edits: build, run, test, repeat. It should take seconds to minutes.
- The **outer loop** is everything after a push: the pull request checks, the merge pipeline and the release.

Quality improves most when you **enlarge the inner loop**: let developers run more of the real system and more of the real tests *before* they push. Every bug caught there never reaches the pipeline, and never costs a teammate time.

## Three tiers of environment

{% include diagrams/environments.html %}

### 1. The developer machine

Modern tooling can run a whole distributed application locally. With **.NET Aspire**, for instance, a single command starts every service, database and message broker the application needs, each in its own container or process, with a dashboard for logs and traces. That has two consequences:

- Each developer gets **their own ephemeral environment** at no cost.
- **End-to-end tests can run without a deployment**, against the local stack, so they become part of the normal edit-and-test loop.

See this applied to a real code base in [Where to run: eShop and Aspire]({{ '/master/eshop-and-aspire/' | relative_url }}).

### 2. The CI pipeline

Pipelines need real dependencies without shared state. **Test containers** start a real database or broker for the duration of a test run and throw it away afterwards, so tests are faithful and repeatable. The same tests that run locally run here, with no special setup.

### 3. Cloud environments on demand

For checks that need production-like infrastructure, such as performance baselines, network rules and identity, create an environment **per change** (or per release candidate) and destroy it after. Managed offerings such as **Azure Deployment Environments** exist for this, and infrastructure as code makes it repeatable.

## Avoid one environment per test type

A pattern to resist: a permanent "performance environment", a "security environment", a "UAT environment", each drifting from the others and from production. They are slow to keep in sync, contested between teams and hide configuration bugs.

Prefer **a few disposable environments that every test type can use**. Create, test, destroy. If an environment cannot be rebuilt from code, treat that as the bug to fix.

## Stages and gates

A **quality gate** is an automated check that must pass before a change moves to the next stage. Failing the gate stops the change and points at the commit that caused it.

{% include diagrams/quality-gates.html %}

| Stage | Typical gate | Speed target |
|---|---|---|
| **Local** | Unit tests, linters and analyzers, whole-app run, E2E against the local stack. | Seconds to minutes |
| **Pull request** | Build, unit and integration tests, static analysis, secret scan, AI-assisted review plus human approval. | Under about 10 minutes |
| **Main** | Full integration suite, E2E on an ephemeral environment, dependency scan. | Tens of minutes |
| **Release** | Smoke tests, performance baseline, approval gate, versioned artifact. | Minutes to hours |
| **Production** | Synthetic checks, monitoring and alerts, canary release, rollback plan. | Continuous |

## Designing good gates

- **Make them fast.** A gate that takes an hour gets bypassed. Run the quick checks first and parallelise the rest.
- **Make them reliable.** A flaky gate teaches people to click "re-run". Quarantine and fix flaky tests promptly.
- **Make them informative.** A failure should say what broke and where, in the pull request, not in a log nobody opens.
- **Make them proportionate.** Match gate strictness to the risk (see the [risk matrix]({{ '/master/test-strategy/' | relative_url }})). Not every repository needs every gate.
- **Make them non-negotiable.** Gates that can be skipped silently are suggestions. Allow exceptions, but make them visible and deliberate.
- **Tune the thresholds.** Start with "no new critical issues" rather than "zero issues" so the gate is achievable on an existing code base, then tighten over time.

## Gates beyond tests

Tests are not the only gate. The same pipeline slots can enforce:

- **Static analysis and linting** for code quality and known bug patterns.
- **Security scanning**: code, dependencies and secrets.
- **API design rules** and **breaking-change detection** on OpenAPI specifications.
- **Licence and supply-chain checks** on dependencies.
- **Review requirements**: human review for every change, with AI assistance where useful.

Find tools that can act as gates in the [catalogue]({{ '/qa-tools/' | relative_url }}?gate=1&sort=importance). For the practicalities of running and organising tests inside these stages, continue with [Test data and execution]({{ '/master/test-data-and-execution/' | relative_url }}).
