---
title: Why we test
part: Foundations
order: 1
summary: A test is an executable expectation. It lets you change software without fear, trace a failure back to a commit, and check the spec before your users do.
tool_types: [Unit, Test Rutime]
---

Every team says "quality matters". Fewer can say what a test is *for*. Start there, because the answer shapes every decision in the rest of this guide.

## A test is an expression of an expectation

A test states something you expect to be true about your system and checks it at runtime. That is a broad definition on purpose. It covers a unit test asserting a return value, a load test asserting that the 95th-percentile latency stays below a threshold, and a script asserting that a deployment answers `200 OK`. If you can assert it while the system runs, it is a test.

Seen this way, a test suite is a **living specification**: a set of expectations that stays honest because it fails when the system stops meeting them.

## What tests give you

| You get | Because |
|---|---|
| **Confidence before deployment** | The system is exercised in a controlled place, not for the first time in production. |
| **Traceability** | When a check fails, you can tie it to the commit that broke it instead of guessing. |
| **Specification checks** | Requirements become assertions. Ambiguity shows up when you try to write them. |
| **A safety net for change** | Refactoring, upgrading a dependency or rewriting a module becomes routine instead of risky. |
| **Shared understanding** | A readable test explains behaviour better than an out-of-date document. |

The safety net is the one that pays the longest. Teams with good tests change code *fearlessly*; teams without them slow down as the system grows, because every change might break something unseen.

## Tests are gates

Tests are most valuable when they are enforced automatically at the points where change enters the system:

- **On every pull request**, so a regression never reaches the main branch.
- **Before a release**, so what you ship is what you verified.
- **After a deployment**, so you know the running system is healthy.

A check that nobody is forced to look at gets ignored. Wiring tests into the pipeline as *gates* is what turns them from a habit into a guarantee. See [Environments and quality gates]({{ '/master/environments-and-quality-gates/' | relative_url }}).

## Quality has a cost

Tests are code. They need to be written, reviewed, kept green and kept fast. On mature projects the volume of test code can match or exceed the production code, and that is not automatically a problem: it is the price of changing a large system safely. It becomes a problem when it is accidental.

So the question is never "should we test?" but **"how much, where, and of what kind, for this project?"** That is a *test strategy*, and it is the subject of the [next page]({{ '/master/test-strategy/' | relative_url }}).

## AI makes tests more important, not less

AI coding assistants and agents write plausible code quickly. "Plausible" is the risk: a vague prompt produces code that compiles, looks right and behaves wrongly in ways nobody asked about. This is the *vibe coding* trap.

Tests are the counterweight, because they are the one part of the spec the agent cannot talk its way around:

- Tests tell the agent (and you) what "done" means.
- Failing tests give the agent a precise, machine-readable signal to iterate against.
- Generated code that passes meaningful tests is far easier to trust and to review.

More generated code means more need for automated verification. I develop this in [AI in testing]({{ '/master/ai-in-testing/' | relative_url }}) and in the post [Vibe coding needs more tests, not fewer]({{ '/blog/vibe-coding-needs-more-tests/' | relative_url }}).

## What a good test looks like

- **Fast.** Slow tests do not get run before pushing.
- **Deterministic.** Same input, same result. A flaky test is worse than no test because it teaches people to ignore failures.
- **Specific.** When it fails, the name and message tell you what broke.
- **Independent.** No hidden order or shared state between tests.
- **Readable.** Arrange, act, assert, with only the detail that matters.

<div class="note" markdown="1">
**Rule of thumb.** If a failing test does not make you want to fix something, the test is wrong or the expectation is unclear. Fix that first.
</div>
