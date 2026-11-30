---
title: Choosing tools
part: Landscape
order: 6
summary: How to pick testing tools without chasing trends, and how to use the QA tools catalogue to shortlist options by type, lifecycle phase, maturity and fit.
tool_types: [Unit, E2E, Performance, Security, Linter, Mock]
---

There is always a new testing tool. The goal is not the best tool in the abstract but the **right tool for your strategy, stack and team**. Start from the need, not from the logo.

## Start with the need

Before comparing tools, write down:

1. **What do you need to verify?** (See [Types of tests]({{ '/master/types-of-tests/' | relative_url }}).)
2. **Where in the lifecycle does it run?** Plan, code, build, test, release, deploy, operate or monitor.
3. **Who will own it?** A development team, a DevOps team, a security team or a QA team each bring different skills and expectations.
4. **What must it plug into?** Your language, your CI system, your cloud.

A tool that answers all four is a candidate. A tool that needs you to change your stack to use it probably is not.

## Selection criteria

| Criterion | Why it matters |
|---|---|
| **Fit with your stack** | A tool that feels native to your language gets used. One that feels foreign gets bypassed. |
| **Maturity** | Check release cadence, community, documentation and how long it has been around. Mature tools age better. |
| **Runs locally** | If developers cannot run it on their machine, feedback is slower and fixes are guesswork. |
| **Runs in CI** | It needs a headless mode, sensible exit codes and machine-readable output. |
| **Can act as a quality gate** | Can a failure block a merge or a release, with a threshold you control? |
| **Has an API or CLI** | Automation and reporting need more than a GUI. |
| **Implementation complexity** | Time to the first useful result is a real cost. Be honest about it. |
| **Licence and cost** | Include the people cost, not only the price tag. |
| **Exit cost** | How hard is it to leave? Prefer open formats and standard protocols. |

## How the catalogue helps

The [QA tools catalogue]({{ '/qa-tools/' | relative_url }}) lists tools with the attributes above, so you can filter instead of browsing.

Each tool card shows:

- **Type and family** so you can find alternatives in the same category.
- **Maturity** (high, medium or low).
- **Lifecycle phases** it covers, highlighted in teal.
- **Four scores from 1 to 5**: *importance* (how broadly relevant it is), *output* (how rich its results are), *complexity* (how hard it is to implement, where lower is easier) and *AI use* (how much it is built on AI).
- **Flags**: Microsoft, runs locally, has an API, usable as a quality gate.

The scores are my own ratings. Use them to **rank a shortlist**, not to settle an argument.

### Shortcuts

Every filter is stored in the address bar, so these links open a ready-made view:

- [Tools that can act as a quality gate]({{ '/qa-tools/' | relative_url }}?gate=1&sort=importance)
- [Tools that run locally and are easy to adopt]({{ '/qa-tools/' | relative_url }}?local=1&sort=complexity)
- [Security tools]({{ '/qa-tools/' | relative_url }}?type=Security)
- [Performance tools]({{ '/qa-tools/' | relative_url }}?type=Performance)
- [End-to-end tools]({{ '/qa-tools/' | relative_url }}?type=E2E)
- [Tools for the test phase of the lifecycle]({{ '/qa-tools/' | relative_url }}?phase=test&sort=importance)
- [Tools with the strongest AI focus]({{ '/qa-tools/' | relative_url }}?sort=ai)

## A pragmatic process

1. **Shortlist three.** Use the catalogue filters, then add whatever your team already knows.
2. **Run a time-boxed spike.** One person, one real scenario, one or two days.
3. **Judge on the criteria**, not on a demo. Did it run in CI? Was the failure message useful?
4. **Decide and write it down**: what you chose, what you rejected, and when you will revisit.

## Habits that pay off

- **Prefer boring.** The established tool with good documentation beats the exciting one with a thin community.
- **Consolidate.** Every extra tool is another thing to learn, upgrade and secure.
- **Wrap lightly.** Keep tests readable and avoid deep custom frameworks around third-party tools; they become a liability.
- **Make the pipeline the product.** A tool is only as useful as its place in the pipeline. See [Environments and quality gates]({{ '/master/environments-and-quality-gates/' | relative_url }}).
