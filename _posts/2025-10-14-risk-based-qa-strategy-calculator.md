---
layout: post
title: "A risk-based QA strategy you can explain in five minutes"
description: "Why most teams over- or under-test, and how a four-question score turns the conversation about how much QA is enough into something you can discuss and defend."
date: 2025-10-14 09:00:00 +0000
tags: [strategy, risk, quality, planning]
guide: [qa-strategy-calculator, test-strategy, testing-landscape]
---

"How much testing is enough?" is one of the hardest questions in software, and most teams answer it with habit. Either they do what they did on the last project, or they do whatever the loudest person in the room prefers. The result is predictable: the internal tool with a handful of users gets a heavy end-to-end suite nobody maintains, while the revenue-critical service ships with a few unit tests and a prayer.

The root cause is simple. **The right amount of testing depends on context**, and context is rarely made explicit. This post describes a lightweight way of making it explicit: four questions, one score and a conversation about what follows.

## Test where it hurts

A test strategy is a set of choices about where to spend limited effort. The principle that makes those choices defensible is **risk**: the likelihood that something breaks multiplied by the cost if it does.

- A bug in an internal report that three people read once a month is cheap.
- A bug in checkout that silently drops orders is very expensive.

Same codebase size, same team, completely different testing needs. A good strategy says so out loud and spends accordingly. Read more in [Test strategy]({{ '/master/test-strategy/' | relative_url }}).

## Four questions

Four factors capture most of what should influence the level of investment. Each is rated 1 to 5:

| Factor | What it asks | Weight |
|---|---|---|
| **Project maturity** | Proof of concept, MVP, active development, production, or enterprise-critical? | ×2 |
| **Business risk** | Internal tool through to mission-critical: what does a failure cost? | ×3 |
| **Team testing maturity** | Manual only, basic automation, intermediate, advanced, expert? | ×1 |
| **User scale** | From fewer than a hundred users to more than a hundred thousand | ×2 |

The score is:

> **Score = maturity × 2 + risk × 3 + team × 1 + scale × 2**, ranging from 8 to 40.

Risk has the highest weight deliberately: it is the factor you cannot negotiate away. Team maturity has the lowest weight because skills can be grown, and a less experienced team needs *support*, not permission to test less.

## From score to level

| Score | Level | Investment | Automation target |
|---|---|---|---|
| 8 – 15 | Minimal | Low | 20 – 40 % |
| 16 – 25 | Standard | Medium | 50 – 70 % |
| 26 – 35 | Comprehensive | High | 70 – 85 % |
| 36 – 40 | Enterprise | Maximum | 85 – 95 % |

Each level also suggests a **test mix** (the share of effort by layer) and a **starting toolset**. Counter-intuitively, higher levels shift *more* effort to unit tests, because fast, cheap tests at the base of the [pyramid]({{ '/master/testing-landscape/' | relative_url }}) are what make large-scale automation affordable. More investment means a broader, better-automated foundation, not more UI tests.

## Four worked examples

**A prototype for a hackathon.** Maturity 1, risk 2, team 3, scale 1.
Score: 2 + 6 + 3 + 2 = **13, Minimal.** A few unit tests around the tricky logic, manual checks, move on. Heavy automation would be waste.

**An internal admin tool in production.** Maturity 4, risk 1, team 3, scale 1.
Score: 8 + 3 + 3 + 2 = **16, Standard (low end).** Unit and integration tests plus a smoke test of the main flow. The risk is low, so resist the urge to gold-plate.

**An online shop.** Maturity 4, risk 4, team 3, scale 4.
Score: 8 + 12 + 3 + 8 = **31, Comprehensive.** The full pyramid, performance tests before peak periods, security scanning in the pipeline, and end-to-end tests for the checkout journey.

**A payments platform.** Maturity 5, risk 5, team 4, scale 5.
Score: 10 + 15 + 4 + 10 = **39, Enterprise.** Everything above, plus resilience and chaos experiments, compliance evidence, and production monitoring treated as part of testing.

## What the score is for

It is easy to misuse a number, so be clear about its job:

- **It is a conversation starter.** If two people disagree on the score, the useful discussion is *why* they rated risk differently. That discussion is the value.
- **It makes assumptions visible.** "We assumed 1,000 users, but marketing expects 50,000" is a finding.
- **It is not a verdict.** A score of 25 and a score of 26 are not different worlds. Use ranges and judgement.
- **It is not permanent.** Rescore when the project changes stage, when the user base grows or when a new regulation arrives.
- **It applies per component.** A payment service and a settings page inside one product deserve different levels.

## Using it with a team

A format that works in a planning session or workshop:

1. **Pick the product or component.** One at a time.
2. **Each person rates the four factors privately**, then reveal together.
3. **Discuss the biggest differences.** Especially risk and scale.
4. **Agree the level**, then compare it with what you *actually* do today.
5. **Write down the gap and the first three actions.** For example: "add contract tests for the orders API", "add a smoke test to the pipeline", "stop maintaining the 40 brittle UI tests".

Revisit every quarter or when something significant changes.

## Common objections

**"A score can't capture our situation."** Correct, and it does not try to. It captures enough to get the conversation started in the right place. Adjust the weights if your context demands it.

**"We already know what to test."** Then writing it down costs five minutes and gives new team members and stakeholders the reasoning.

**"Management wants fewer tests to save money."** The score gives you a language for it: lowering the investment is a decision about accepting more risk, not a free saving.

## Try it

The interactive [QA strategy calculator]({{ '/master/qa-strategy-calculator/' | relative_url }}) computes the score, level, test mix and starting practices as you answer, and the link in your address bar reproduces your answers so you can share them. Then use the [QA Tools catalogue]({{ '/qa-tools/' | relative_url }}) to pick tools that match the level.

## Takeaways

- The right amount of testing depends on **risk and context**; make both explicit.
- Four weighted questions give a **score, a level and a starting plan** you can explain in five minutes.
- Higher levels mean a **stronger, more automated base**, not more UI tests.
- Use the result to **start a conversation**, rescore as things change and apply it per component.
