---
title: QA strategy calculator
part: Foundations
order: 3
wide: true
toc: false
scripts: [calculator.js]
summary: Answer four questions about your project and get a suggested level of QA investment, automation target and test mix. A conversation starter, not a verdict.
tool_types: [Unit, Integration, E2E, Performance]
---

Answer the four questions below. The result updates as you choose, and the link in your address bar reproduces your answers so you can share them.

{% include calculator.html %}

## How the score works

Each answer is scored from 1 to 5 and weighted by how strongly it should influence the investment:

<p class="note"><strong>Score</strong> = maturity × 2 + risk × 3 + team × 1 + scale × 2. The minimum is 8, the maximum 40.</p>

Business risk carries the highest weight because the cost of a defect, not the size of the code base, is what justifies testing effort. Team maturity has the lowest weight because skills can be built, whereas risk cannot be negotiated away.

## The four levels

| Score | Level | Investment | Automation target | Typical situation |
|---|---|---|---|---|
| 8 – 15 | **Minimal** | Low | 20 – 40 % | Proofs of concept and internal tools. Manual testing plus basic unit tests. |
| 16 – 25 | **Standard** | Medium | 50 – 70 % | Products in active development. Unit, integration and the key end-to-end flows. |
| 26 – 35 | **Comprehensive** | High | 70 – 85 % | Business-critical products. The full pyramid plus performance and security testing. |
| 36 – 40 | **Enterprise** | Maximum | 85 – 95 % | Mission-critical, high-scale systems. Complete coverage, chaos engineering and compliance checks. |

## Suggested test mix

The mix below is the share of *test effort* by layer, not a count of tests.

| Level | Unit | Integration | E2E | Manual |
|---|---|---|---|---|
| Minimal | 60 % | 25 % | 10 % | 5 % |
| Standard | 70 % | 20 % | 8 % | 2 % |
| Comprehensive | 75 % | 18 % | 5 % | 2 % |
| Enterprise | 80 % | 15 % | 4 % | 1 % |

The higher the level, the more weight moves to fast, cheap tests at the base of the [pyramid]({{ '/master/testing-landscape/' | relative_url }}). Higher investment does not mean more UI tests; it means a broader and better-automated foundation.

## Tooling to start from

| Level | Team size | Starting point |
|---|---|---|
| Minimal | Small | A unit-test framework (xUnit, NUnit, Jest), Postman or Bruno for APIs, and manual checks. |
| Standard | Medium | Jest or xUnit, TestContainers for real dependencies, Playwright for key flows, CI/CD with pull-request gates. |
| Comprehensive | Large | A full automation stack, load-testing tools, security scanners in the pipeline. |
| Enterprise | Large | Enterprise test platforms, custom frameworks, advanced monitoring and chaos tooling. |

Browse and filter concrete options in the [QA tools catalogue]({{ '/qa-tools/' | relative_url }}), or read [Choosing tools]({{ '/master/choosing-tools/' | relative_url }}).

## Use it well

- **Argue about the inputs, not the output.** If two people disagree on the score, the useful conversation is *why* they rated risk differently.
- **Rescore at each stage change.** A proof of concept that becomes a product needs a new answer.
- **Rescore per component.** A payment service and an internal admin page in the same system deserve different levels.
- **Treat the numbers as ranges.** A score of 25 and a score of 26 are not different worlds.

The reasoning behind the inputs is in [Test strategy]({{ '/master/test-strategy/' | relative_url }}). The thinking behind the calculator is explained in the post [A risk-based QA strategy you can explain in five minutes]({{ '/blog/risk-based-qa-strategy-calculator/' | relative_url }}).
