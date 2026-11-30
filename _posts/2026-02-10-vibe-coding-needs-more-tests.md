---
layout: post
title: "Vibe coding needs more tests, not fewer"
description: "AI makes writing code nearly free. Verifying it is not. Here is how to keep speed and safety together when most of the code comes from a model."
date: 2026-02-10 09:00:00 +0000
tags: [ai, vibe-coding, testing, quality]
guide: [ai-in-testing, test-strategy, environments-and-quality-gates]
---

"Vibe coding" is a wonderfully honest name. You describe what you want in plain language, the model produces code, you run it, it mostly seems to work, and you carry on. For prototypes, scripts and throwaway experiments, it is a delight. The trouble starts when the prototype quietly becomes the product.

The thesis of this post is simple: **when code becomes cheap to produce, verification becomes the scarce resource.** That makes tests *more* valuable, not less.

## Why the economics change

Before AI assistants, writing code was the slow, expensive part, and testing was a smaller slice of the effort. Now:

- **Producing code** takes seconds.
- **Reading and understanding it** takes the same time as ever, and there is more of it.
- **Verifying it behaves correctly** is unchanged, and the volume of code to verify has grown.

If you ship at ten times the rate with the same verification, defects reach production ten times faster. The bottleneck has moved from *typing* to *trusting*.

## What goes wrong

None of these failures is exotic. They are the ordinary risks of fast, unreviewed code:

- **Plausible but wrong.** The code compiles, the demo path works, and an edge case corrupts data.
- **Unspecified behaviour.** A vague prompt produces vague behaviour: nobody decided what should happen on empty input, on timeout or for two concurrent users.
- **Silent regressions.** Asking for "one small change" can alter something unrelated, and without tests nobody notices.
- **Insecure defaults.** Models reproduce common patterns, including common vulnerabilities, such as unvalidated input, over-broad permissions and secrets in code.
- **Duplicated and inconsistent code.** Each prompt solves its own problem, so the codebase fills with near-copies that diverge.
- **Tests that prove nothing.** Asked to "add tests", a model may write assertions that simply mirror the code, including its bugs.

## The safety net

You do not need to give up the speed. You need to build the net before you climb higher.

### 1. Make the tests the specification

The most reliable way to direct an AI is to give it a **failing test** and ask for the code that makes it pass. A test is an unambiguous, executable statement of what "done" means, and the agent can iterate against real feedback instead of guessing.

```text
Here is a failing test for the discount rule. Make it pass without
changing the test, and without altering any other behaviour.
Run the full suite before you finish and report the result.
```

Writing or at least *approving* that test is the human's job. It is where the product decisions live.

### 2. Keep the base of the pyramid wide

Fast unit and integration tests are what let you accept AI-generated changes with confidence: they run in seconds, they pinpoint the problem and the agent can run them itself. Resist the temptation to rely on a few large end-to-end tests that are slow, flaky and difficult to diagnose. See the [testing landscape]({{ '/master/testing-landscape/' | relative_url }}).

### 3. Put objective checks in the loop

Linters, type checkers, analyzers and security scanners give instant, unbiased feedback. Make them part of both the agent's loop (so it fixes issues before you see them) and the pipeline (so nothing bypasses them). They catch a whole class of problems without anyone reading a line.

### 4. Gate on evidence

Pull requests should merge on **evidence**, not on how confident the description sounds. A sensible gate for AI-assisted changes:

- Build, tests and static analysis pass.
- Secret scanning and dependency review pass.
- Changed code has meaningful test coverage (judged by a reviewer, not only a percentage).
- A human has read the diff.

More on the stages in [Environments and quality gates]({{ '/master/environments-and-quality-gates/' | relative_url }}).

### 5. Check that the tests can fail

A test that cannot fail is decoration. Two quick checks:

- **Break the code on purpose** and confirm the test turns red.
- **Run mutation testing** on critical modules, which does that systematically.

This matters doubly for AI-written tests, which often confirm whatever the code already does.

### 6. Review for intent, not syntax

Reviewing AI output is different from reviewing a colleague's. The syntax is usually fine; the question is: *does this do what we actually want, including the cases nobody mentioned?* Read the tests first. If they describe the right behaviour, the implementation matters less.

## A practical operating model

| Situation | Approach |
|---|---|
| **Throwaway prototype or spike** | Vibe away. Delete it afterwards, or rewrite it deliberately. |
| **Internal tool, low risk** | AI-assisted, with a few tests on the core logic and a smoke test. |
| **Customer-facing feature** | Tests first, AI implements, objective checks and human review before merge. |
| **Security-, money- or safety-critical code** | Humans design and own it; AI assists under strict review, with the full gate set. |

This is the [risk-based approach]({{ '/blog/risk-based-qa-strategy-calculator/' | relative_url }}) applied to AI: the more a failure costs, the more verification you demand, regardless of who or what wrote the code.

## Habits that keep teams out of trouble

- **Be specific.** Name behaviours, edge cases, frameworks and conventions in the prompt.
- **Keep changes small.** A ten-line diff can be understood; a two-thousand-line one cannot.
- **Commit often.** Small commits make a bad generation easy to revert.
- **Never paste secrets or confidential data** into tools you have not approved.
- **Own what you merge.** "The AI wrote it" is not an incident-review answer.
- **Track outcomes.** Escaped defects and rework tell you whether AI is helping or just moving the cost.

## Takeaways

- Cheap code makes **verification the scarce resource**.
- Use **tests as the specification**: failing test first, AI implements, tests prove it.
- Keep a **wide base of fast tests** and **objective checks in the loop**.
- **Gate on evidence**, make sure tests can fail, and review for intent.
- Scale the rigour to the **risk**, not to the author.

For the practical side of using AI across the testing workflow, see the guide page [AI in testing]({{ '/master/ai-in-testing/' | relative_url }}).
