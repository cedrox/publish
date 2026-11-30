---
title: Resources
part: Reference
order: 12
summary: A curated list of public documentation, tools and reading to go deeper on every topic in this guide.
tool_types: [Test Rutime, Framework]
---

Every link below points to public documentation. For a searchable, filterable catalogue of tools, use [QA Tools]({{ '/qa-tools/' | relative_url }}).

## Principles and strategy

- [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html), Martin Fowler / Ham Vocke. The clearest introduction to a balanced automated test portfolio.
- [Google Testing Blog](https://testing.googleblog.com/). Short, practical essays on testing at scale.
- [Azure Well-Architected Framework](https://learn.microsoft.com/azure/well-architected/). Reliability, security and operational-excellence guidance, with testing woven through it.
- [Test and evaluate AI workloads](https://learn.microsoft.com/azure/well-architected/ai/test). How to test and evaluate systems that contain AI.

## UI and end-to-end testing

- [Playwright](https://playwright.dev/). Cross-browser end-to-end testing with auto-waiting, tracing and a strong test runner.
- [Playwright MCP server](https://github.com/microsoft/playwright-mcp). Lets AI agents drive a real browser.
- [Azure App Testing](https://learn.microsoft.com/azure/app-testing/). Managed services for running browser tests and load tests at scale.
- [Playwright Workspaces](https://learn.microsoft.com/azure/app-testing/playwright-workspaces/overview-what-is-microsoft-playwright-workspaces). Cloud-hosted browsers for parallel Playwright runs.
- [Gherkin reference](https://cucumber.io/docs/gherkin/reference/). The full syntax for Given, When, Then scenarios.

## Integration, contracts and data

- [.NET Aspire](https://learn.microsoft.com/dotnet/aspire/) and the [Aspire samples](https://github.com/dotnet/aspire-samples). Describe and run a distributed application, including its dependencies, for local development and tests.
- [Testcontainers](https://testcontainers.com/). Real databases and services in disposable containers.
- [Pact](https://docs.pact.io/). Consumer-driven contract testing between services.
- [Bogus](https://github.com/bchavez/Bogus). Realistic fake data generation for .NET.

## API quality

- [Spectral](https://stoplight.io/open-source/spectral). Linting for OpenAPI documents and other JSON or YAML.
- [oasdiff](https://github.com/oasdiff/oasdiff). Detects breaking changes between two versions of an OpenAPI specification.
- [42Crunch](https://42crunch.com/). API security audit and conformance scanning.
- [RESTler](https://github.com/microsoft/restler-fuzzer) and the paper [Intelligent REST API Data Fuzzing](https://www.microsoft.com/en-us/research/publication/intelligent-rest-api-data-fuzzing/). Stateful fuzzing of REST APIs.

## Performance and resilience

- [k6](https://k6.io/), [Apache JMeter](https://jmeter.apache.org/) and [Locust](https://locust.io/). Open-source load testing tools with different scripting styles.
- [Azure Load Testing](https://learn.microsoft.com/azure/app-testing/load-testing/overview-what-is-azure-load-testing). Managed load generation that runs your existing JMeter or Locust scripts.
- [Azure Chaos Studio](https://learn.microsoft.com/azure/chaos-studio/chaos-studio-overview). Controlled fault injection for resilience experiments.

## Security and quality in the pipeline

- [GitHub Advanced Security and code security](https://docs.github.com/code-security). Code scanning, secret scanning and dependency review.
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/). A comprehensive methodology for testing web application security.
- [Stryker mutation testing](https://stryker-mutator.io/). Checks whether your tests actually notice when the code is broken.

## AI assistance

- [GitHub Copilot coding agent](https://docs.github.com/copilot/concepts/coding-agent/about-copilot-coding-agent). An agent that works on issues and opens pull requests for review.
- [AI in testing]({{ '/master/ai-in-testing/' | relative_url }}). This guide's page on using AI safely in your testing workflow.
