---
layout: post
title: "AI-powered test automation: what works and what doesn't"
description: "A practical look at where AI genuinely helps with test automation, and where it creates new problems."
date: 2024-01-15 10:00:00 +0000
tags: [ai, testing, automation]
guide: [ai-in-testing, types-of-tests, test-strategy]
---

Every few months a new tool promises that AI will write all your tests. The reality, after a year of heavy experimentation across the industry, is more nuanced and more useful. AI is a real productivity boost for some parts of test automation and a distraction for others. Knowing which is which is what separates teams that benefit from teams that collect flaky, meaningless tests faster than before.

## The problems AI is aiming at

Traditional test automation has four chronic problems:

- **Creation cost.** Writing a good test takes real time, so coverage grows slowly.
- **Brittleness.** Tests tied to implementation details break whenever the UI or internals change.
- **Blind spots.** People tend to test the paths they already thought about.
- **Maintenance.** An unloved suite rots; failures get ignored and the suite loses its value.

AI tools claim to address all four. They are strongest on the first, partly useful on the second and third, and, in practice, they can make the fourth worse.

## Where AI helps today

### 1. Drafting unit tests

Give a modern coding assistant a function and it will produce a reasonable set of unit tests, including edge cases (empty input, boundaries, null handling) you might have skipped. For a developer this turns a ten-minute chore into a two-minute review.

The key word is **review**. Generated unit tests tend to describe what the code currently *does*, bugs included. A test that merely restates the implementation gives you coverage numbers and no safety.

### 2. Closing gaps in an existing suite

Pointing an assistant at "the part of this module with no tests" and asking for a first pass is a good way to climb out of a coverage hole. Treat the result as a starting point you refine, rename and prune.

### 3. Suggesting scenarios

Ask "what could go wrong with this feature?" and a model will produce a respectable list: concurrency, time zones, partial failures, permission combinations. Not every item is relevant, but the list is a cheap prompt for your own thinking. This is brainstorming, and it works well because a human filters the output.

### 4. Explaining and triaging failures

Pasting a stack trace and a log excerpt into an assistant often gets you a plausible root cause faster than reading unfamiliar code. It is a time saver for diagnosis, not a replacement for reproducing the issue.

### 5. Reviewing changes

Automated pull request review can flag a missing test, a swallowed exception or a risky pattern within seconds of the PR opening. It is a useful extra pair of eyes, and nothing more than that.

## Where AI disappoints

**Self-healing locators.** Several tools advertise tests that "heal themselves" when the UI changes. Sometimes that is great. Sometimes the tool quietly adapts to a *regression*, for example by clicking a different button that happens to match, and the test goes green on broken behaviour. A test that cannot fail is worse than no test.

**Knowing what matters.** A model does not know that the payment flow loses money when it fails and the settings page does not. Prioritisation is a business decision, which is exactly why a [risk-based test strategy]({{ '/master/test-strategy/' | relative_url }}) matters.

**Timing and state.** AI-generated end-to-end tests love `sleep(5)`. They also assume clean state that rarely exists. These are the root causes of flaky tests.

**Large systems.** Limited context means the model cannot see cross-service contracts or the history behind a strange workaround.

## A workflow that holds up

1. **Decide what to test** using risk, not the AI's enthusiasm. Start from the strategy.
2. **Let AI draft**, with specific instructions: behaviour, edge cases, naming conventions, the framework you use.
3. **Review like production code.** Does each test assert something meaningful? Does it fail when the behaviour is wrong? A quick check is to temporarily break the code and watch for a red test.
4. **Run linters and analyzers** over the generated tests too. Cheap, objective feedback beats opinion.
5. **Keep gates deterministic.** Anything that can block a release should be a repeatable test, not a model's judgement of the day.

## Measuring the benefit honestly

Do not measure "tests generated". Measure outcomes that matter:

- **Time to first useful test** for a new feature.
- **Escaped defects** in areas where AI-assisted tests were added.
- **Flake rate** of the new tests.
- **Review effort**: how long a person spends fixing generated tests.

If review effort eats the time saved, you have not gained anything yet. Adjust the prompts, the conventions you feed the model or the scope you delegate.

## Takeaways

- AI is excellent at **drafting** and **brainstorming** tests and mediocre at **judging** what matters.
- Review generated tests with at least the same scrutiny as generated code.
- Prefer deterministic tests for gates; use AI to *find* issues and *speed up* authoring.
- Strategy first, tools second. AI makes a good strategy faster to execute and a bad one faster to fail.

For the full picture on using AI safely in your testing workflow, read the guide page on [AI in testing]({{ '/master/ai-in-testing/' | relative_url }}). And if you are wondering how much automation a given project deserves, try the [QA strategy calculator]({{ '/master/qa-strategy-calculator/' | relative_url }}).
