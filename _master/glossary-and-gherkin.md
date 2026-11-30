---
title: Glossary and Gherkin
part: Reference
order: 10
summary: The vocabulary of software testing in one page, plus a short primer on Gherkin, the Given/When/Then language for readable scenarios.
tool_types: [E2E]
---

## Glossary

| Term | Meaning |
|---|---|
| **Acceptance test** | A check that a feature meets the agreed business expectation, usually written in business language. |
| **Arrange, act, assert** | The three-part structure of a clear test: set up, perform the action, check the result. |
| **BDD** (behaviour-driven development) | Developing from shared, readable examples of behaviour, often written in Gherkin. |
| **Black-box testing** | Testing through inputs and outputs only, without knowledge of the internals. |
| **Canary release** | Rolling a change out to a small share of users first and widening it as signals stay healthy. |
| **Chaos engineering** | Deliberately injecting failures to prove a system degrades gracefully. |
| **Code coverage** | The share of code executed by tests. It shows what is *untested*, not what is *verified*. |
| **Contract test** | A test that checks two services still agree on how they talk to each other. |
| **Edge case** | An input or condition at the boundary of what the code handles, such as empty, maximum or malformed. |
| **End-to-end (E2E) test** | A test that drives the whole system the way a user would. |
| **Exploratory testing** | Simultaneous learning, test design and execution, guided by curiosity. |
| **Flaky test** | A test that passes and fails without any change to the code. |
| **Fuzzing** | Sending large amounts of unexpected or random input to find crashes and security issues. |
| **Fuzzy case** | An imprecise input, such as a typo or different spelling, that the system should still handle sensibly. |
| **Gherkin** | A plain-language syntax (Feature, Scenario, Given, When, Then) for describing behaviour. |
| **Integration test** | A test of several components working together with real collaborators. |
| **Mock / stub / fake** | A stand-in for a real dependency. A *stub* returns canned answers, a *mock* also verifies how it was called, a *fake* is a lightweight working replacement. |
| **Quality gate** | An automated check that must pass before a change can move to the next stage. |
| **Regression** | Something that used to work and no longer does. |
| **Shift left** | Moving testing and quality checks earlier in the lifecycle. |
| **Shift right** | Testing and learning in production through monitoring, canaries and experiments. |
| **Smoke test** | A minimal check that the system is alive after a build or deployment. |
| **Soak test** | A long-running load test that looks for leaks and slow degradation. |
| **TDD** (test-driven development) | Writing a failing test first, then the code that makes it pass, then refactoring. |
| **Test double** | The general term for any stand-in used in place of a real dependency. |
| **Test pyramid** | The model recommending many fast low-level tests and few slow high-level ones. |
| **Unit test** | A test of one small piece of logic in isolation. |
| **White-box testing** | Designing tests using knowledge of the internal code structure. |

## Gherkin in five minutes

Gherkin describes behaviour in plain language that product owners, testers and developers can all read. Files end in `.feature`.

```gherkin
Feature: Password reset
  As a registered user
  I want to reset a forgotten password
  So that I can regain access to my account

  Background:
    Given a registered user with the email "sam@example.com"

  Scenario: Requesting a reset link
    When the user requests a password reset
    Then a reset email is sent to "sam@example.com"

  Scenario Outline: Rejecting weak passwords
    Given the user opened a valid reset link
    When they choose the password "<password>"
    Then they see the message "<message>"

    Examples:
      | password | message                     |
      | abc      | Password is too short       |
      | password | Password is too common      |
```

### The keywords

| Keyword | Purpose |
|---|---|
| **Feature** | A short description of the capability under test. |
| **Background** | Steps shared by every scenario in the file. |
| **Scenario** | One concrete example of behaviour. |
| **Given** | The starting context. |
| **When** | The action or event. |
| **Then** | The expected outcome. |
| **And / But** | Continue the previous step type. |
| **Scenario Outline + Examples** | The same scenario run for several data rows. |

### Writing good scenarios

- **Describe behaviour, not clicks.** "When the user requests a reset" outlasts "When the user clicks the blue button".
- **One behaviour per scenario.** Short scenarios are easier to read and to diagnose.
- **Use business language.** If a product owner cannot read it, it is not doing its job.
- **Keep them few.** Gherkin is a communication tool; use it for the behaviours worth discussing, not as a replacement for unit tests.

Gherkin is also a handy way to **brief an AI agent**: a scenario is an unambiguous goal. See [AI in testing]({{ '/master/ai-in-testing/' | relative_url }}).
