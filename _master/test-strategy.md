---
title: Test strategy
part: Foundations
order: 2
summary: A test strategy is a set of decisions, not a document. Learn the inputs that drive them, how risk and impact shape the depth of testing, and which strategy fits which kind of project.
tool_types: [Unit, Integration, E2E, Performance, Security]
---

A **test strategy** answers five questions for a specific project: *what* do we test, *how deeply*, *where*, *who* does it, and *when*. It is a set of decisions you can defend, not a template you fill in.

The same strategy cannot fit a weekend proof of concept and a payment platform. Fitting the strategy to the project is the whole skill.

## Seven inputs that shape the strategy

| Input | What to ask |
|---|---|
| **Project maturity** | Is this a proof of concept, an MVP, a migration, a greenfield build, a legacy modernisation, or a mature product? |
| **Team maturity and size** | How experienced is the team with automation? Is there a dedicated QA role, or are developers the testers? |
| **Release cadence** | Once a quarter, weekly, or many times a day? Faster cadence demands more automation. |
| **User base and scale** | Ten internal users or millions? Scale raises the cost of every defect and adds performance concerns. |
| **Technical complexity** | How many services, integrations and data stores are involved? |
| **Business criticality** | What does an hour of downtime or one wrong result cost? |
| **Risk factors** | Technical, business, operational and security risk, assessed separately. |

Write the answers down. A one-page summary of these seven inputs is already a useful strategy artefact, and it explains your choices to anyone who joins later.

## Risk and impact decide the depth

Not every part of a system deserves the same investment. Place each area on two axes: how *likely* it is to fail (risk), and how *bad* it is when it does (impact).

{% include diagrams/risk-matrix.html %}

- **High risk, high impact.** Test with everything: unit, integration, end-to-end, performance and security. Gate the release on it.
- **High risk, lower impact.** Cover with unit and integration tests, and rely on monitoring to catch the rest quickly.
- **Low risk, high impact.** These rarely fail but hurt when they do. Cover the key flows with integration and end-to-end tests, and rehearse rollback.
- **Low risk, low impact.** Keep it light: basic unit tests and a smoke test.

This is where a strategy saves money: it tells you where *not* to test as clearly as where to test.

## Strategy by project type

Combining project type, risk and team maturity gives a good starting point.

| Project type | Risk | Team | Strategy | Emphasis |
|---|---|---|---|---|
| POC | Low | Beginner | **Validation-first** | Prove the idea works. Manual checks plus a few tests on the risky core. |
| POC | Medium | Intermediate | **Rapid prototyping** | Fast feedback and smoke tests. Throwaway code is acceptable. |
| MVP | Low | Beginner | **Essential coverage** | Unit tests on core logic and one happy-path end-to-end test. |
| MVP | Medium | Intermediate | **Lean automation** | Automate what repeats. CI on every pull request. |
| MVP | High | Expert | **Risk-mitigated MVP** | Deep tests on the risky fifth, plus security and performance baselines. |
| Migration | Medium | Intermediate | **Regression-heavy** | Characterisation tests and side-by-side comparison with the old system. |
| Migration | High | Expert | **Zero-downtime migration** | Dual runs, canary release and rehearsed rollback. |
| Greenfield | Medium | Intermediate | **Foundation building** | Establish the pyramid, pipelines and patterns early while it is cheap. |
| Greenfield | High | Expert | **Quality-first** | TDD or BDD, contract tests and gates from day one. |
| Production | High | Expert | **Enterprise-grade** | Full pyramid, performance, security, chaos and compliance. |

Treat the table as a conversation starter. If your project sits between two rows, take the more demanding one for the risky areas and the lighter one elsewhere.

## From judgement to numbers

Gut feel works until you have to explain it to a sponsor. The [QA strategy calculator]({{ '/master/qa-strategy-calculator/' | relative_url }}) scores four dimensions (maturity, risk, team and scale), maps the result to one of four investment levels, and suggests a test mix. Use it as a structured way to start the discussion, not as a verdict.

## A one-page strategy template

1. **Context.** The seven inputs above, in a sentence each.
2. **Risks.** The top five, with likelihood and impact.
3. **Test levels.** Which layers of the [pyramid]({{ '/master/testing-landscape/' | relative_url }}) you invest in, and the target mix.
4. **Environments and data.** Where tests run, and how data is created ([details]({{ '/master/test-data-and-execution/' | relative_url }})).
5. **Gates.** What must pass at pull request, merge and release ([details]({{ '/master/environments-and-quality-gates/' | relative_url }})).
6. **Ownership.** Who writes, runs, fixes and triages.
7. **Measures.** A few honest numbers (see below).
8. **Review date.** Strategies expire. Revisit them when the project changes stage.

## Measure what matters

Choose a few measures that change decisions:

- **Escaped defects**: bugs found by users instead of by tests.
- **Pipeline time**: how long a developer waits for feedback.
- **Flaky-test rate**: how often a failure turns out not to be real.
- **Time to restore**: how fast you recover when something does slip through.

Be careful with raw code coverage. It tells you what code ran, not what was verified, and it is easy to game. Use it to find *untested* areas, not as a target.

## Common pitfalls

- **Strategy as shelf-ware.** A document nobody reads or applies.
- **One size fits all.** Copying last project's strategy without checking the inputs.
- **The ice-cream cone.** Many slow manual and UI tests, few unit tests. It is expensive and brittle; flip it.
- **Testing everything equally.** Spreading effort evenly leaves the risky parts under-tested.
- **Leaving it to the end.** Quality work started at the end of the project is a delay, not a safeguard.
