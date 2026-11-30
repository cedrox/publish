---
title: AI in testing
part: Practice
order: 10
summary: Where AI genuinely helps with testing today (writing tests, reviewing changes, exploring the app), where it does not, and how to keep a human in the loop.
tool_types: [AI Agent and code analysis, Agent, AI Eval]
---

AI changes both sides of testing: it **speeds up the work of testing**, and it **produces far more code that needs testing**. Used well it is a strong assistant. Used carelessly it multiplies the problems tests exist to catch.

## A useful mental model

Treat AI as a **fast, tireless junior colleague**: good at drafts, patterns and repetition; unreliable on judgement, context and edge cases; always needing review. It does not remove the need for a test strategy. It makes the strategy more important, because the strategy tells the AI, and you, what to verify.

## Where AI helps

### Drafting and extending tests

Coding assistants and agents are good at the mechanical parts of testing:

- **Generating unit tests** for existing code, including edge cases you did not think of.
- **Filling gaps** once you point at an untested area.
- **Translating** between frameworks or languages.
- **Updating tests** after a refactor.

Always review what they produce. The common failures are tests that *assert what the code does* rather than what it *should* do, tests that mock away the thing under test, and tests that pass for the wrong reason.

### Working from a failing test

The most reliable way to direct a coding agent is to give it **a failing test and ask it to make it pass**. The test is an unambiguous, machine-checkable specification. Agents that can run the test suite iterate on real feedback instead of guessing, and the result is easy to verify.

### Reviewing changes

AI-assisted pull request review can catch missing tests, risky patterns and inconsistencies in seconds, and it is available at any hour. Use it as an **additional** reviewer that raises questions, not as the approver. See the gates in [Environments and quality gates]({{ '/master/environments-and-quality-gates/' | relative_url }}).

### Exploratory testing with an agent

Browser-automation tools that expose the page to an AI model, such as the **Playwright MCP server**, let an agent *explore* an application: navigate, interact, observe and report what looks wrong. Describing the scenario in **Gherkin** (Given, When, Then) gives the agent a clear goal and gives you a readable record of what it tried.

```gherkin
Feature: Order checkout
  Scenario: A returning customer pays by card
    Given I am signed in as a returning customer
    And my basket contains 2 items
    When I check out and pay by card
    Then I see an order confirmation
    And I receive a confirmation email
```

Watch the videos for a walkthrough of [Playwright MCP](https://youtu.be/SL0tm-dRthQ) and an introduction to [Gherkin](https://youtu.be/VtktHHg2wQc):

<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/SL0tm-dRthQ"
    title="Playwright MCP"
    width="560"
    height="315"
    style="width: 100%; height: auto; aspect-ratio: 16 / 9; border: 0;"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen>
  </iframe>
  <figcaption>Playwright MCP</figcaption>
</figure>

<figure>
  <iframe
    src="https://www.youtube-nocookie.com/embed/VtktHHg2wQc"
    title="Gherkin"
    width="560"
    height="315"
    style="width: 100%; height: auto; aspect-ratio: 16 / 9; border: 0;"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen>
  </iframe>
  <figcaption>Gherkin</figcaption>
</figure>

Treat the output as **leads to investigate**, not as a pass or fail verdict. Promote anything valuable into a deterministic automated test, so that you do not depend on an agent re-discovering it each run. The post [Exploratory testing with Playwright MCP and Gherkin]({{ '/blog/exploratory-testing-playwright-mcp-gherkin/' | relative_url }}) walks through a worked example.

### Scaling tests in the cloud

Managed services can run Playwright tests at scale across many browsers in parallel and give you traces, screenshots and videos for each run. That removes the cost of maintaining your own grid and makes large end-to-end suites practical.

### The linter loop

Static analyzers, linters and type checkers give an agent instant, objective feedback. Wiring them into the loop (the agent edits, the analyzer runs, the agent fixes) catches a whole class of problems before a human ever sees them.

## Where AI struggles

- **Knowing what is important.** It does not know your business risk unless you tell it.
- **Flaky or timing-sensitive behaviour.** It will happily write a test with a sleep.
- **Test intent.** It can reproduce current behaviour, bugs included.
- **Large, interconnected systems.** Limited context means it misses cross-cutting concerns.
- **Being right when it sounds sure.** Confident text is not evidence.

## Keep a human in the loop

- **A person owns every test that gates a release.** AI drafts; people decide what is trustworthy.
- **Review generated tests as carefully as generated code.** Check they fail when the behaviour breaks: make the code wrong and watch the test go red.
- **Be specific in prompts.** Name the behaviour, the edge cases and the frameworks and conventions you use.
- **Prefer deterministic tests for gates.** Use agent-driven exploration to *find* issues, not to *block* releases.
- **Mind your data.** Do not paste secrets, personal data or confidential code into tools you have not approved.

## Vibe coding needs a safety net

"Vibe coding" means describing what you want and accepting whatever the model produces. It is great for prototypes and dangerous for anything that has to last: unspecific instructions produce code with unspecific behaviour. The defence is the same as it always was, applied earlier and more strictly:

1. Write (or approve) the tests that define "done" first.
2. Let the AI implement against them.
3. Gate the change on those tests and on static analysis.
4. Review what remains by hand.

## Testing AI features themselves

If the product you are building *contains* AI (a chat assistant, a summariser, an agent), the usual tests are not enough, because the output is not deterministic. Teams add **evaluation**: scoring responses on qualities such as **groundedness** (is it supported by the source data?), **relevance**, **coherence**, **fluency** and **similarity** to a reference answer, with a representative dataset, run in the pipeline and tracked over time. That is a topic of its own; the Azure Well-Architected Framework guidance on testing and evaluating AI workloads is a good starting point (see [Resources]({{ '/master/resources/' | relative_url }})).
