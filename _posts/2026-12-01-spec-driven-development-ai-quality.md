---
layout: post
title: "Spec-driven development: keeping AI-generated code aligned with quality"
description: "A practical guide to writing just enough durable specification to keep AI-assisted changes aligned with product intent, architecture and testable behaviour."
date: 2026-12-01 07:00:00 +0000
tags: [ai, software-development, testing, quality]
guide: [ai-in-testing, test-strategy, environments-and-quality-gates, glossary-and-gherkin]
---

An AI coding assistant can turn “add search” into a convincing demo in minutes. But should it search the current page or every record? What happens when there are no matches? Is the endpoint allowed to expose records the current user cannot see?

The code can compile, pass a happy-path test and still answer those questions incorrectly. As [AI makes code faster to produce]({{ '/blog/vibe-coding-needs-more-tests/' | relative_url }}), the harder work is preserving the product’s intent: deciding what “right” means and collecting enough evidence to show that a change meets it.

**Spec-driven development (SDD)** makes that intent explicit before implementation. A specification is more than a prompt or a document written once and forgotten: it is a durable, reviewable description of expected behaviour and constraints that can guide planning, implementation and verification.

## What belongs in a useful specification?

Start with what a person needs to accomplish, then describe outcomes that someone can observe. A useful specification may record:

- The problem, intended users and expected outcome.
- Functional requirements and acceptance criteria.
- Important examples, edge cases and failure behaviour.
- Security, performance, accessibility or other non-functional constraints.
- Explicit exclusions and architectural decisions that affect the change.

It does not need every implementation detail. The goal is to settle decisions that otherwise would be guessed by a developer, an AI agent or a reviewer.

For example, “search should be fast” is hard to accept or reject. A more useful, explicitly illustrative requirement might be: “With 100,000 indexed records and 50 concurrent requests, the search API returns the first page within 300 ms at the 95th percentile.” That requirement can inform a measurable performance test and a release decision. A real team should choose thresholds that fit its users and system, not copy numbers from an example.

The same principle applies to functional behaviour. Compare “export the visible tickets” with a scenario that says which tickets appear when an **Open** filter is active, whether export covers the current page or all matching results, and what an empty result looks like. A small, concrete example can prevent a larger misunderstanding.

## Why SDD Matters for Software Quality

### It helps prevent correct code from solving the wrong problem

When requirements live only in a prompt, conversation or scattered comments, an agent has to infer what the product should do. A reviewed specification makes assumptions, acceptance criteria and out-of-scope behaviour visible before they turn into code.

### It preserves context and architectural intent

Version-controlled decisions give future developers and agents a durable reference beyond the current chat or ticket. Shared principles about interfaces, dependencies, security and testing also help prevent individually reasonable changes from slowly pulling the system away from its architecture.

### It makes quality easier to test and review

Observable requirements can become acceptance tests, performance checks or release criteria. Reviewers can compare the implementation and its evidence against the agreed behaviour—not just ask whether the code looks reasonable. The goal is not to make every decision mechanical, but to make important decisions explicit and verifiable.

## From intent to evidence

An effective SDD workflow connects each important requirement to evidence:

**Requirement → acceptance criterion → test or other check → implementation → verification result**

In practice:

1. **Agree on the problem.** Identify the user, the outcome and any ambiguity that could change the solution.
2. **Describe observable behaviour.** Write acceptance criteria and examples that distinguish a correct result from a plausible mistake.
3. **Record constraints and scope.** Include relevant boundaries, failure cases and non-functional requirements. Say what is deliberately out of scope.
4. **Plan only as much as the change needs.** Make necessary dependencies, interfaces, data changes and rollout considerations visible.
5. **Implement and verify.** Use tests, analysis, review or operational checks to evaluate the agreed criteria. Record what passed and what remains uncertain.
6. **Update the durable truth when behaviour changes.** If feedback changes the decision, update the specification and affected tests instead of letting the old contract and new code drift apart.

A specification does **not** make code correct by itself. A test can faithfully encode the wrong requirement, and a document can go stale. People still need to review product decisions, tests and the implementation together. This is the same reason [AI-generated tests need human judgement]({{ '/master/ai-in-testing/' | relative_url }}).

## Keep the process proportional to risk

SDD is not a mandate to write a long design document for every change. Scale the durable detail to the chance and cost of getting a decision wrong:

| Change | A proportionate starting point |
|---|---|
| Local refactor or low-risk defect | A concise issue with a reproducible example and acceptance criteria |
| Contained feature | A short specification, concrete scenarios and the tests that verify them |
| Cross-cutting change | Requirements, interfaces, architecture, failure modes, migration and a validation plan |
| High-impact or regulated system | Traceability from requirements and controls to tests, approvals and release evidence |

For low-risk work that can be described and verified in a few lines, the issue may be enough. If the decision will still matter after the issue is closed, put the durable contract somewhere versioned and discoverable. Choose [test depth and quality gates]({{ '/master/test-strategy/' | relative_url }}) according to the same risk, rather than adding process indiscriminately.

## Choosing a workflow

Several tools help teams structure specification-led changes, but they make different trade-offs. Treat these as starting points, not proof of quality:

| Approach | How it helps | A useful fit |
|---|---|---|
| [GitHub Spec Kit](https://github.github.io/spec-kit/) | Provides an adaptable, agent-supported process from specifying and planning through implementation and convergence, with project-level principles and Markdown artifacts. | Teams that want a repeatable, structured workflow and are willing to tailor its steps to their project. |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) | Puts a proposed change and its specification deltas side by side, so existing requirements can be updated without documenting an entire established system first. | Brownfield projects where teams want to review the intended behaviour change before implementation. |
| [BMad Method](https://github.com/bmad-code-org/BMAD-METHOD) | Coordinates product and engineering work through agents and workflows, scaling the planning effort to the change. | Teams that want guided discovery and delivery, not only a place to store feature requirements. |
| [Amazon Kiro specifications](https://kiro.dev/docs/specs/) | Integrates structured requirements, design and task planning into Kiro's development environment. | Developers who prefer a tool-integrated specification workflow. |
| Markdown, tests and issues | Uses ordinary repository files for durable decisions, executable checks for behaviour and issues for delivery coordination. | Small teams that want minimal tooling and can maintain clear acceptance criteria and reviews. |

These approaches are not interchangeable. Spec Kit offers a configurable process; OpenSpec focuses on proposed changes and spec deltas; BMad coordinates a broader delivery workflow; Kiro provides an integrated product experience. A lightweight team can use the same underlying discipline without adopting any of them.

**No framework can supply product judgement.** A detailed process may still create false confidence if requirements are vague, tests merely echo the implementation, or nobody reviews the result. Conversely, an issue with one clear scenario may be exactly the right specification for a small change.

## Where to keep specifications

Use the repository for decisions that should remain understandable after a conversation ends or an issue closes. For example:

```text
AGENTS.md                         # project-wide guidance for people and agents
docs/
  architecture/
    overview.md
    decisions/                    # durable architecture decisions (ADRs)
  quality/
    testing-strategy.md
specs/
  payments/
    requirements.md
    scenarios.md
```

For an OpenSpec-style workflow, a proposed change can also live in its own temporary change folder until it is reviewed and incorporated into the system's enduring specification. Keep durable capability contracts, architecture decisions and temporary proposals distinguishable; archive or update proposals once implementation is complete.

Use issues and project boards for the work around those files: ownership, priority, status, discussion, milestones and links to pull requests. They answer “who is doing what, and when?” A versioned specification answers “what behaviour and constraints should continue to hold?”

Keeping these artifacts beside the code makes them easier to review with implementation changes and easier for coding tools to discover. It also lets a pull request show how the requirement, tests and code changed together. A [quality gate]({{ '/master/environments-and-quality-gates/' | relative_url }}) can then check the evidence that matters for that project; it cannot decide whether the product promise itself is the right one.

## A practical way to start

Before the next AI-assisted feature, ask one question: **what is one example on which two reasonable implementations could disagree?** Write down the expected outcome, agree on it with the people who own the decision, and turn it into a check where practical. For readable examples of behaviour, see the guide to [Gherkin and acceptance scenarios]({{ '/master/glossary-and-gherkin/' | relative_url }}).

Then let the agent help with the implementation, while keeping the agreed example and its evidence in view. If the change reveals that the original decision was wrong, revise the specification and the relevant checks openly. That is more useful than defending an outdated document—or quietly shipping a new behaviour nobody agreed to.

For another practical example of how to revise a spec as a team learns, see [testing an AI feature when more than one answer can be right]({{ '/blog/evaluating-ai-powered-software/' | relative_url }}). The aim is not more paperwork. It is fewer decisions lost between a conversation, a code change and the software people actually use.
