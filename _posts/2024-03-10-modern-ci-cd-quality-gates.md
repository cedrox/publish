---
layout: post
title: "Modern CI/CD quality gates: building pipelines you can trust"
description: "What a good quality gate looks like, which checks belong at each stage, and how to keep gates fast, fair and enforced."
date: 2024-03-10 14:00:00 +0000
tags: [cicd, devops, quality]
guide: [environments-and-quality-gates, test-data-and-execution, test-strategy]
---

A quality gate is an automated decision: *this change may continue, or it may not*. Good gates make quality visible and shipping boring. Bad gates are slow, flaky or arbitrary, and teams learn to route around them. This post is about building the first kind.

## What makes a good gate

A gate worth having is:

- **Objective.** It passes or fails on evidence, not opinion.
- **Fast.** Developers wait for it, so the earliest gates must return in minutes.
- **Reliable.** A gate that fails randomly trains people to click "re-run" without reading.
- **Actionable.** The failure message says what is wrong and where.
- **Enforced.** If it can be bypassed casually, it is a suggestion.

## Gates by stage

Spread checks across the pipeline according to cost and speed: fast and cheap first, slow and expensive later.

| Stage | Typical checks | Target time |
|---|---|---|
| **Local / pre-commit** | Formatting, linting, quick unit tests | Seconds |
| **Pull request** | Build, unit and integration tests, static analysis, secret and dependency scans, contract checks | Under about 10 minutes |
| **After merge (main)** | Full test suite, packaged artifact, container scan | Under about 30 minutes |
| **Test / staging** | Deployed smoke tests, end-to-end critical paths, performance baseline | Under about an hour |
| **Production** | Health checks, canary analysis, automated rollback | Continuous |

The exact numbers matter less than the principle: **every stage is a filter, and each filter should remove a different kind of problem**.

## A pipeline skeleton

```yaml
name: ci
on:
  pull_request:
  push:
    branches: [main]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-dotnet@v4
        with:
          dotnet-version: 8.0.x
      - run: dotnet build --configuration Release --no-restore
      - run: dotnet test --configuration Release --no-build --collect:"XPlat Code Coverage"

  static-analysis:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: dotnet format --verify-no-changes

  security:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    steps:
      - uses: actions/checkout@v4
      - uses: actions/dependency-review-action@v4
        if: github.event_name == 'pull_request'
```

Separate jobs run in parallel, so total time is the slowest job rather than the sum of all of them.

## Gates people actually respect

### Tests

- Fail on **any failing test.** Not "most".
- **Quarantine flaky tests** immediately into a separate, non-blocking job, and track them until fixed. Never normalise red.
- Keep the PR suite **fast**. Move slow suites after merge or to a nightly run.

### Coverage

Coverage is a useful *signal* and a terrible *target*. A sensible approach:

- Gate on **coverage of new or changed code**, not the global number.
- Treat a drop as a prompt for a conversation, not an automatic rejection.
- Remember coverage shows what is *not tested*, never what is *verified*.

### Static analysis

Linters and analyzers are the cheapest objective feedback you have. Gate on **new** warnings, fix legacy ones gradually, and keep the rule set small enough that people believe in it.

### Security

Add secret scanning, dependency review and code scanning as gates (see [GitHub Advanced Security best practices]({{ '/blog/github-advanced-security-best-practices/' | relative_url }})).

### Performance

A performance gate does not need a full load test. A short baseline test on a stable environment, with a tolerance band (for example, a response-time regression of more than 20 percent fails), catches the regressions that matter.

### Review

Required reviews are a gate too. Keep them effective: small pull requests, clear descriptions, and a reviewer who has time. An AI reviewer can add a first pass; a person still approves.

## Build once, promote many

Rebuilding for each environment means you never tested what you ship. Instead:

1. **Build the artifact once**, tagged by commit hash.
2. **Promote the same artifact** through test, staging and production.
3. **Configure per environment** from outside the artifact.

## Handling failure well

- **Fail fast.** Run the cheapest checks first.
- **Surface results where people look**, such as the pull request, with a clear summary and links to logs and traces.
- **Own the pipeline.** Pipeline health (duration, flake rate, queue time) is a product metric. Review it regularly.
- **Make bypass exceptional.** Emergency overrides should be rare, logged and reviewed afterwards.

## Common mistakes

- **One giant gate.** A 90-minute suite on every push guarantees people stop pushing small changes.
- **Gating on vanity metrics.** A 90 percent coverage target produces tests that execute lines without asserting anything.
- **Ignoring flakiness.** A flaky gate is worse than no gate, because it teaches people to distrust all gates.
- **No ratchet.** Fixing nothing and gating on nothing leaves quality to luck. Gate on *new* problems and improve the old ones steadily.

## Takeaways

- Put cheap, fast checks first and expensive ones later.
- Gate on **new** problems; improve legacy ones in parallel.
- Keep gates **deterministic, fast and enforced**.
- Build once, promote the same artifact, and measure the pipeline itself.

The guide page [Environments and quality gates]({{ '/master/environments-and-quality-gates/' | relative_url }}) has the full checklist, and the [QA Tools catalogue]({{ '/qa-tools/?gate=1&sort=importance' | relative_url }}) lists tools that work well as automated gates.
