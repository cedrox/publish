---
layout: post
title: "Spec-Driven Development: Keeping Quality in the Loop When AI Writes the Code"
description: "AI makes code faster to produce, not easier to get right. How Spec-Driven Development keeps intent, architecture and tests aligned, how Spec Kit, OpenSpec and BMAD compare, and where specifications should live."
date: 2026-12-01 07:00:00 +0000
tags: [ai, vibe-coding, testing, quality]
guide: [ai-in-testing, test-strategy, environments-and-quality-gates, glossary-and-gherkin]
---

AI coding assistants have dramatically increased the speed at which software can be produced. But generating code faster does not automatically mean building better software (see [Vibe coding needs more tests, not fewer]({{ '/blog/vibe-coding-needs-more-tests/' | relative_url }})).

The central risk is no longer only *“Can we implement this?”* It is increasingly *“Can we ensure that what is implemented still matches the product intent, architectural constraints, and expected behaviour?”*

This is where Spec-Driven Development, or SDD, becomes important.

## What Is Spec-Driven Development?

Spec-Driven Development is an approach in which the specification is not merely documentation written before or after development. It becomes a first-class engineering artifact that guides planning, implementation, review, testing, and future changes.

A typical SDD workflow looks like this:

1. Define the problem and expected outcomes.
2. Describe functional and non-functional requirements.
3. Make architectural decisions and constraints explicit.
4. Break the specification into implementable tasks.
5. Generate or write the code.
6. Verify the implementation against the specification.
7. Update the specification when the intended behaviour changes.

GitHub’s [Spec Kit](https://github.github.io/spec-kit/), for example, formalises this as a process moving through Specify, Plan, Tasks, Implement, and Converge. Each phase produces Markdown artifacts that provide structured context to the coding agent.

The important shift is simple:

> The specification is no longer a temporary input for development. It becomes the durable source of intent for both humans and AI agents.

## Why SDD Matters for Software Quality

### 1. AI can generate correct code for the wrong requirement

An AI agent can produce code that compiles, passes a few tests, and still solves the wrong problem.

Without an explicit specification, the agent must infer requirements from prompts, existing code, comments, tickets, and conversation history. Those sources are often incomplete or contradictory.

A specification reduces this ambiguity by recording:

- expected behaviour;
- acceptance criteria;
- business rules;
- performance and security constraints;
- error conditions;
- out-of-scope behaviour;
- architectural decisions.

This does not guarantee quality, but it makes quality reviewable and testable.

### 2. Specifications reduce context loss

AI-assisted development often suffers from context collapse. An agent may understand the current prompt while ignoring an architectural decision made several weeks earlier.

Chat history is temporary. Code comments are fragmented. A README usually explains the project, but rarely defines every behavioural contract.

Version-controlled specifications provide durable context. They allow every developer and coding agent to start from the same declared intent rather than reconstructing it from scattered information.

### 3. SDD improves testability

A good specification does not only say what feature should exist. It explains how success can be observed.

For example, this requirement is difficult to verify:

> The search should be fast.

A quality-oriented specification would instead say:

> For a dataset containing up to 100,000 indexed records, the search API must return the first page within 300 ms at the 95th percentile under 50 concurrent requests.

The second version can become:

- an automated performance test;
- a CI [quality gate]({{ '/master/environments-and-quality-gates/' | relative_url }});
- a production service-level objective;
- a criterion for accepting or rejecting an implementation.

The strongest specifications therefore connect requirements to evidence:

**Requirement → Acceptance criterion → Test → Implementation → Verification result**

Acceptance criteria written as [Gherkin scenarios]({{ '/master/glossary-and-gherkin/' | relative_url }}) are a convenient way to make that chain readable by humans and agents alike.

### 4. SDD makes reviews more objective

Traditional code reviews often focus on implementation details:

- Is the code readable?
- Is the abstraction appropriate?
- Are errors handled properly?

Those questions matter, but they do not prove that the correct feature was implemented.

With SDD, the reviewer can also ask:

- Does the implementation satisfy every acceptance criterion?
- Were any constraints silently ignored?
- Do the tests demonstrate the specified behaviour?
- Has the implementation introduced behaviour outside the approved scope?
- Does the specification need to change, or is the code incorrect?

This turns review from a largely subjective inspection into a comparison between intent, implementation, and evidence. It is also how to keep [AI-assisted review]({{ '/master/ai-in-testing/' | relative_url }}) honest: the agent raises questions, the specification answers them.

### 5. Specifications preserve architectural coherence

AI agents are good at local optimisation. They may produce a reasonable implementation for one issue while gradually weakening the overall architecture.

A durable set of project principles can prevent this drift. It may define:

- permitted dependencies;
- module boundaries;
- API conventions;
- data ownership;
- security requirements;
- observability standards;
- testing expectations;
- prohibited implementation patterns.

Spec Kit describes this kind of persistent governance through a project constitution, while OpenSpec focuses more heavily on reviewing explicit change proposals before modifying an existing system.

## SDD Is Not “Big Design Up Front”

Spec-Driven Development can become counterproductive when every minor change requires a lengthy document.

A specification should be proportional to the risk and complexity of the change, the same way a [risk-based test strategy]({{ '/master/test-strategy/' | relative_url }}) spends more effort where failure costs more.

A practical model is:

- **Small bug or local refactoring:** an issue with precise acceptance criteria may be sufficient.
- **Contained feature:** a short specification, design notes, tasks, and tests.
- **Cross-cutting feature:** a complete specification with architecture, data model, interfaces, failure modes, migration, and validation strategy.
- **High-risk system:** formal traceability between requirements, controls, tests, and release evidence.

The objective is not maximum documentation. It is the minimum durable specification required to control the risk of misunderstanding.

## Open-Source SDD Frameworks

Several projects have emerged to structure this workflow. They solve related problems, but their philosophies are different.

### GitHub Spec Kit

[GitHub Spec Kit](https://github.com/github/spec-kit) follows a structured, process-oriented model. Its core workflow carries a feature from specification through planning, task decomposition, implementation, and convergence.

Its strong point is governance. It encourages teams to make project-wide principles and feature-level requirements explicit before implementation begins. It also integrates with many coding agents rather than requiring a single AI environment.

**Philosophy:** establish the rules, specify the feature, plan the implementation, then produce and verify the code.

**Best suited to:** greenfield projects, significant features, architecture-sensitive systems, and teams that want repeatable quality gates.

### OpenSpec

[OpenSpec](https://github.com/Fission-AI/OpenSpec) is built around change proposals and specification deltas. A developer describes a change, the assistant produces a compact proposal and task list, and the change is reviewed before implementation.

It is particularly attractive for brownfield projects because a team does not need to document the entire existing application before starting. Specifications can grow incrementally as changes are introduced. OpenSpec also provides validation mechanisms for spec structure and scenarios.

**Philosophy:** agree on each change before modifying the code, then incorporate the approved delta into the system’s durable specifications.

**Best suited to:** existing codebases, incremental delivery, small teams, and pull-request-oriented workflows.

### BMAD Method

[BMAD Method](https://github.com/bmad-code-org/BMAD-METHOD) takes a broader product-development approach. It uses specialised agent roles and workflows to cover product discovery, requirements, architecture, stories, implementation, and review.

Rather than concentrating only on the technical specification, BMAD attempts to preserve context across the full product lifecycle. Its process can adapt its depth to the size of the change, with smaller requests moving more directly to implementation and complex initiatives receiving greater analysis.

**Philosophy:** simulate a coordinated product and engineering team whose agents preserve decisions and context throughout delivery.

**Best suited to:** new products, solo developers needing structured product roles, and initiatives requiring a product brief, PRD, architecture, and delivery plan.

## Quality-Oriented Comparison

The ratings below are practical assessments rather than formal benchmarks.

| Framework | Core philosophy | Quality strengths | Main quality risk | Best quality use case |
|---|---|---|---|---|
| GitHub Spec Kit | Constitution and structured feature lifecycle | Strong governance, explicit planning, consistency checks, structured artifacts and convergence | Can become process-heavy for small changes | Complex features where architecture and non-functional constraints matter |
| OpenSpec | Reviewable change proposals and spec deltas | Excellent traceability per change, incremental adoption, validation, good fit for brownfield systems | Global architectural consistency requires deliberate project-level rules | Existing projects with frequent, reviewable changes |
| BMAD Method | Adaptive product lifecycle orchestrated through specialised agents | Strong discovery, product alignment, role-based review and context preservation | More artifacts and agent roles can create overhead or false confidence | Products that need structured discovery before development |
| Plain Markdown + GitHub Issues | Team-defined lightweight process | Simple, transparent, flexible, minimal tooling dependency | Quality depends entirely on template discipline and human review | Small teams with mature engineering practices |

Spec Kit, OpenSpec, and BMAD are open-source options, while tools such as Amazon’s [Kiro](https://kiro.dev/docs/specs/) also implement specification workflows but use a different, product-integrated model and are not fully open source.

### My practical interpretation

If the main concern is **architectural quality**, start with Spec Kit.

If the main concern is **controlling changes to an existing application**, OpenSpec offers the most natural model.

If the main concern is **transforming a product idea into a structured implementation**, BMAD provides the broadest lifecycle.

If the project is small and the team already writes excellent acceptance criteria, a lightweight combination of Markdown and GitHub Issues may be sufficient.

The framework itself does not create quality. Quality comes from:

- the precision of the requirements;
- the relevance of the constraints;
- the quality of acceptance criteria;
- the connection between specifications and tests;
- the discipline to update specifications when decisions change.

## Where Should Specifications Live?

The short answer is: durable specifications should live as version-controlled files, while work tracking should live in issues and project boards.

They are complementary, not competing formats.

### Markdown files for durable knowledge

Store specifications as Markdown inside the repository when they describe behaviour or decisions that must remain valid beyond the current sprint.

For example:

```text
/
├── README.md
├── AGENTS.md
├── docs/
│   ├── architecture/
│   │   ├── overview.md
│   │   └── decisions/
│   │       └── ADR-001-event-driven-orchestration.md
│   └── quality/
│       ├── testing-strategy.md
│       └── non-functional-requirements.md
├── specs/
│   ├── identity-and-access/
│   │   ├── specification.md
│   │   ├── acceptance-criteria.md
│   │   └── data-model.md
│   └── agent-orchestration/
│       ├── specification.md
│       └── evaluation-plan.md
└── src/
```

Markdown specifications provide several advantages:

- they are versioned with the code;
- changes can be reviewed through pull requests;
- coding agents can read them directly;
- branches preserve the relationship between code and specification;
- repository search can discover them;
- links can connect requirements to tests, ADRs, and implementation files.

Keep specifications close to the codebase they govern. A spec stored only in an external project-management tool can become detached from the implementation and may not be available to the coding agent.

An `evaluation-plan.md` deserves a place next to the specification when the feature itself is AI-powered: see [How to test an AI feature when more than one answer is right]({{ '/blog/evaluating-ai-powered-software/' | relative_url }}).

### Issues for delivery and coordination

A GitHub Issue should represent a unit of work, not necessarily the complete source of truth for system behaviour.

An issue is well suited to:

- ownership;
- priority;
- status;
- milestones;
- discussion;
- task checklists;
- links to pull requests;
- delivery dates;
- operational bugs.

A useful issue might contain:

```markdown
## Goal
Allow administrators to revoke an active session.

## Specification
specs/identity-and-access/specification.md#session-revocation

## Acceptance criteria
- [ ] A revoked session is rejected on the next request.
- [ ] Revocation is recorded in the audit log.

## Tasks
- [ ] API endpoint
- [ ] Tests
- [ ] Documentation
```

The issue tracks the execution. The Markdown file preserves the contract.

### When an issue alone is enough

Keeping the entire specification in an issue is reasonable when the change is:

- local and low-risk;
- unlikely to become a reusable domain contract;
- expected to be completed in a single pull request;
- fully described by a few acceptance criteria;
- not introducing an architectural decision.

Examples include:

- correcting an incorrect validation message;
- adding one missing log field;
- updating a dependency;
- fixing a reproducible UI defect;
- renaming an internal configuration option.

If the issue introduces behaviour that future developers or agents must understand, its final truth should be moved into a durable specification, test, API contract, or architectural decision record.

## A Recommended Hybrid Workflow

For most AI-assisted projects, I recommend the following model:

1. **Project principles** live in `AGENTS.md`, a constitution file, or `docs/architecture/`.
2. **Durable capabilities and behavioural contracts** live under `specs/`.
3. **Architectural decisions** live as ADRs under `docs/architecture/decisions/`.
4. **OpenSpec-style change proposals** live in dedicated change folders while they are being reviewed.
5. **GitHub Issues** track implementation, responsibility, and progress.
6. **GitHub Projects** provide portfolio and sprint visibility.
7. **Pull requests** link the specification, issue, implementation, tests, and verification evidence.
8. **CI checks** verify tests, schema contracts, linting, security controls, and, where possible, traceability to acceptance criteria (see [Modern CI/CD quality gates]({{ '/blog/modern-ci-cd-quality-gates/' | relative_url }})).

A simple rule helps decide where information belongs:

> If the information should remain true after the issue is closed, it probably belongs in the repository.

## Conclusion

Spec-Driven Development is becoming more important because AI has reduced the cost of producing code, but not the cost of producing the wrong system.

A specification gives humans and agents a shared reference for intent. It makes assumptions visible, reviews more objective, tests more meaningful, and architectural decisions harder to lose.

Spec Kit, OpenSpec, and BMAD offer different levels of structure:

- choose **Spec Kit** for governance and a complete feature lifecycle;
- choose **OpenSpec** for incremental, reviewable changes;
- choose **BMAD** for product-to-code orchestration;
- choose **plain Markdown and GitHub Issues** when the team can maintain the same discipline without a dedicated framework.

The most effective setup is rarely “specifications or issues.” It is:

> Markdown specifications for durable truth, issues for work, pull requests for review, and automated tests for evidence.
