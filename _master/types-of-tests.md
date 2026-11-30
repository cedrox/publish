---
title: Types of tests
part: Landscape
order: 5
summary: A field guide to the main kinds of tests, what each is good at, when to reach for it and which tools to start with.
tool_types: [Unit, Integration, E2E, API, Performance, Security, Chaos, Fuzzy]
---

Use this page as a reference. For each type you get what it checks, when it earns its keep and example tools. Tool names are examples, not endorsements; the [QA tools catalogue]({{ '/qa-tools/' | relative_url }}) lets you compare more options.

## Core functional tests

### Unit tests

Check one small piece of logic in isolation, in memory, in milliseconds.

- **Use for:** business rules, calculations, parsing, validation, anything with branching logic.
- **Avoid:** testing framework plumbing or trivial getters.
- **Examples:** xUnit, NUnit, MSTest (.NET); Jest, Vitest (JavaScript); pytest (Python).

### Integration tests

Check that your code works with its real collaborators: a database, a queue, the file system, another service.

- **Use for:** data access, message handling, configuration wiring, anything where mocks would hide the real behaviour.
- **Tip:** run dependencies in disposable containers so the test is faithful *and* repeatable.
- **Examples:** TestContainers, in-process test hosts, WireMock and similar for external services.

### End-to-end (E2E) tests

Drive the whole system the way a user does, usually through a browser.

- **Use for:** the handful of journeys that must never break (sign-in, checkout, core workflow).
- **Avoid:** using them to check logic that a lower layer can verify faster.
- **Examples:** Playwright, Cypress, Selenium.

### Functional and regression tests

*Functional* tests check behaviour against the requirements. *Regression* tests re-run existing checks to prove that a change did not break what already worked. In a healthy pipeline every automated test doubles as a regression test.

### Smoke and sanity tests

A **smoke test** is a very small set of checks that answers "is it basically alive?" after a deployment. A **sanity test** is a narrow check that one specific change or fix works. Run smoke tests first; if they fail, nothing else is worth running.

## API and contract tests

APIs deserve their own attention because they are the seams between teams.

| Approach | What it catches | Examples |
|---|---|---|
| **Contract testing** (consumer-driven) | A provider change that breaks a specific consumer, before either deploys. | Pact |
| **Specification diffing** | Breaking changes between two versions of an OpenAPI document. | oasdiff and similar |
| **Specification linting** | Inconsistent or insecure API design, as a style and security gate. | Spectral, 42Crunch |
| **Fuzzing** | Crashes and unhandled input found by sending unexpected data. | RESTler, schema-based fuzzers |
| **Scripted request tests** | Behaviour of real endpoints against real data. | Postman, Bruno, REST clients |

These approaches complement each other; the post [API testing without the guesswork]({{ '/blog/api-testing-oas-diff-pact-spectral/' | relative_url }}) compares them in depth.

## Non-functional tests

### Performance tests

Check speed and capacity under load. Several flavours are worth knowing:

- **Load**: expected traffic. Does it hold the target latency?
- **Stress**: beyond expected traffic. Where does it break, and how does it fail?
- **Spike**: sudden surges. Does it recover?
- **Soak**: long duration. Does it leak memory or connections?

**Examples:** k6, JMeter, Locust, Azure Load Testing.

### Security tests

Look for vulnerabilities before attackers do. Layer several techniques: **static analysis** (SAST) reads the code, **dynamic analysis** (DAST) attacks the running app, **dependency scanning** checks libraries for known issues and **secret scanning** catches leaked credentials. **Examples:** SonarQube, GitHub Advanced Security, OWASP ZAP.

### Accessibility tests

Check that people using assistive technology can use the product. Automated tools catch a useful share of problems (missing labels, contrast, structure) but never all of them, so pair them with manual checks. **Examples:** axe-core, Pa11y, Lighthouse.

### Compatibility tests

Check behaviour across browsers, devices, operating systems and versions. Cloud device and browser grids make this affordable; test the combinations your users really have.

### Visual tests

Compare screenshots against an approved baseline to catch unintended layout and styling changes. Keep the scope narrow, since pixel-level checks are sensitive to rendering noise.

### Chaos tests

Inject failures (kill an instance, add latency, cut a dependency) to learn whether the system degrades gracefully. Do it deliberately, with a hypothesis and a limited blast radius. **Examples:** Azure Chaos Studio, Gremlin.

## Human testing

### Exploratory testing

A tester designs and runs tests at the same time, following curiosity and what they learn. It finds the problems nobody thought to specify. AI agents can now carry out a form of it too; see [AI in testing]({{ '/master/ai-in-testing/' | relative_url }}).

### Usability testing

Watch real people attempt real tasks. No automated check can tell you that a flow is confusing.

## Quick selection guide

| If you need to know… | Reach for… |
|---|---|
| Does this function compute the right result? | Unit test |
| Does my code work with the real database? | Integration test |
| Can a user complete the checkout? | E2E test |
| Will this API change break consumers? | Contract test, spec diff |
| Will it hold up on launch day? | Load and stress test |
| Is it exposed to known vulnerability classes? | SAST, DAST, dependency scan |
| What happens when a dependency dies? | Chaos test |
| Is this pleasant to use? | Usability and exploratory testing |
