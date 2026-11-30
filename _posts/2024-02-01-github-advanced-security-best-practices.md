---
layout: post
title: "GitHub Advanced Security: best practices for code protection"
description: "How to turn on code scanning, secret scanning and dependency review so they actually reduce risk instead of producing noise."
date: 2024-02-01 09:30:00 +0000
tags: [security, github, devsecops]
guide: [environments-and-quality-gates, types-of-tests]
---

Security testing is still testing, and like any other testing it only works if it runs early, runs automatically and produces results people trust. GitHub Advanced Security (GHAS) bundles three capabilities that fit that description: **code scanning**, **secret scanning** and **dependency review**. This post covers how to adopt them so they reduce risk rather than generate a wall of alerts nobody reads.

## The three pillars

| Capability | Finds | Typical moment |
|---|---|---|
| **Code scanning** | Vulnerabilities in your own code (injection, unsafe deserialisation, path traversal) | On every pull request, plus a scheduled run |
| **Secret scanning** | Tokens, keys and passwords committed to the repository | On push, before the secret lands |
| **Dependency review** | Known-vulnerable or disallowed packages introduced by a change | On every pull request |

Together they sit in the "code" and "build" stages of the pipeline, the cheapest place to find a security problem.

## Code scanning with CodeQL

CodeQL treats your code as a queryable database and runs queries that look for vulnerability patterns. A minimal workflow:

```yaml
name: CodeQL
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  schedule:
    - cron: "0 5 * * 1"   # weekly, catches newly published queries

jobs:
  analyze:
    runs-on: ubuntu-latest
    permissions:
      security-events: write
      contents: read
    strategy:
      matrix:
        language: [csharp, javascript-typescript]
    steps:
      - uses: actions/checkout@v4
      - uses: github/codeql-action/init@v3
        with:
          languages: {% raw %}${{ matrix.language }}{% endraw %}
          queries: security-extended
      - uses: github/codeql-action/autobuild@v3
      - uses: github/codeql-action/analyze@v3
```

Notes that save pain later:

- **Run on pull requests**, so findings show as annotations in the diff while the author still remembers the code.
- **Keep the scheduled run.** New queries are published regularly; a weekly scan finds old code with new rules.
- **Start with the default query suite**, then move to `security-extended` once the team is comfortable with the volume.
- **Compiled languages need a working build.** If autobuild fails, replace it with explicit build commands.

## Secret scanning and push protection

Secret scanning looks for known token formats. **Push protection** goes further: it blocks the push *before* the secret enters history. Turn push protection on. Cleaning a leaked secret out of history is far more expensive than stopping it at the door.

Practical rules:

- **Treat every detected secret as compromised.** Rotate it first, then clean up.
- **Allow bypass only with a reason**, and review bypasses periodically.
- **Keep secrets out of code entirely.** Use a secret manager or managed identity, and have tests read credentials from the environment.

## Dependency review and Dependabot

Most of your running code is not yours. Two features keep it in check:

```yaml
name: Dependency review
on: pull_request
permissions:
  contents: read
jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/dependency-review-action@v4
        with:
          fail-on-severity: high
```

- **Dependency review** blocks a pull request that introduces a vulnerable package (and can enforce a licence policy).
- **Dependabot** opens pull requests to update dependencies and fix known vulnerabilities. Group minor updates so you do not drown in PRs.

## Make it a gate, but earn the right to

A scanner that blocks the pipeline on day one, with two hundred inherited findings, will be disabled by Friday. A rollout that works:

1. **Observe.** Enable everything in non-blocking mode and look at the volume.
2. **Triage the backlog once.** Fix the critical items, dismiss false positives with a documented reason, schedule the rest.
3. **Block only on new findings.** Pull requests must not *introduce* high-severity alerts; legacy debt is handled separately.
4. **Require the checks.** Use branch protection or rulesets so the checks must pass before merge.
5. **Review the numbers monthly.** Open alerts, mean time to fix, bypass count.

## Reduce the noise

Noise is the real enemy of security tooling. Fight it deliberately:

- **Dismiss with a reason**, so the same false positive does not return.
- **Tune queries and paths.** Exclude generated code and test fixtures from analysis where it makes sense.
- **Assign owners.** An alert without an owner is just a number. Route alerts to the team that owns the code.
- **Prioritise by exposure.** A medium finding on an internet-facing endpoint can matter more than a high one in an internal tool.

## Where this fits in your test strategy

Security checks are one layer. Pair them with:

- **Unit tests** for authorisation rules and input validation.
- **API tests** that assert 401 and 403 behaviour.
- **DAST** against a running environment, which finds issues static analysis cannot see.

You can browse security-focused tools in the [QA Tools catalogue]({{ '/qa-tools/?family=SAST' | relative_url }}).

## Takeaways

- Turn on **push protection** first; it is the cheapest win.
- Run **code scanning on pull requests** and on a schedule.
- Add **dependency review** to stop new vulnerable packages at the door.
- Roll out in stages: observe, triage, block new findings, then enforce.
- Treat alert noise as a defect and fix it.
