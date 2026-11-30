---
title: "Where to run: eShop and Aspire"
part: Practice
order: 8
summary: eShop, Microsoft's reference .NET app, shows how Aspire moves end-to-end tests into the inner loop and onto the CI agent, so you need fewer environments.
tool_types: [Test Rutime, Integration, E2E]
scripts: [aspire-pipeline.js]
wide: true
---

[Environments and quality gates]({{ '/master/environments-and-quality-gates/' | relative_url }}) explains *where* tests should run. This page applies that to a real code base: [**eShop**](https://github.com/dotnet/eShop), Microsoft's reference e-commerce application built with [.NET Aspire](https://learn.microsoft.com/dotnet/aspire/). It's a good QA environment to learn from because everything a test needs is described in code and can be started with one command.

## eShop in one paragraph

eShop is a distributed application: a Blazor web store, a .NET MAUI client, and APIs for catalog, basket, ordering, identity and webhooks. They talk to PostgreSQL, Redis and RabbitMQ. An **AppHost** project describes the whole system:

```csharp
var redis    = builder.AddRedis("redis");
var rabbitMq = builder.AddRabbitMQ("eventbus");
var postgres = builder.AddPostgres("postgres").WithImage("ankane/pgvector");
var orderDb  = postgres.AddDatabase("orderingdb");

var orderingApi = builder.AddDotnetProject("ordering-api", "../Ordering.API")
    .WithReference(rabbitMq).WaitFor(rabbitMq)
    .WithReference(orderDb).WaitFor(orderDb);
```

The same description runs the app on a laptop, starts it for a test run on a CI agent and deploys it to Azure. That's what changes the testing picture.

## Why Aspire changes the CI/CD pipeline

The animation walks through a typical enterprise pipeline twice: first without Aspire, then with it. Use **Play**, or step with the arrows.

{% include diagrams/aspire-pipeline.html %}

The four changes, side by side:

| | Before Aspire | With Aspire |
|---|---|---|
| **1. Developer machine** | E2E and functional tests are hard to run locally, so bugs are found after the push. | The whole app runs locally, so E2E tests (and some DAST tools) run before the push. |
| **2. Pull request and main** | Tests need a running system, so the pipeline must deploy first. | The CI agent starts the AppHost and tests against it, with no deployment step. |
| **3. Parallelism** | Long suites queue on a shared environment and data collides. | Each developer and each pipeline run gets an ephemeral environment, so work runs in parallel. |
| **4. Environment count** | One long-lived environment per test type, each drifting from production. | Keep a few production-like stages for pen tests, performance and smoke tests. |

The core idea is to **enlarge the inner loop**. Tests that used to need a deployed environment now run on the source code: on your machine and in the pull request. A failing end-to-end test then blocks the merge rather than surprising the release.

## How eShop tests itself

{% include diagrams/eshop-test-layers.html %}

- **Unit tests** (MSTest, NSubstitute) cover the API domains and the MAUI client's view models. They run in milliseconds and need nothing else.
- **Functional tests** (xUnit) use the Aspire host to start real databases in containers, so they test against the real infrastructure rather than in-memory fakes. The [tests README](https://github.com/dotnet/eShop/tree/main/tests) notes that Docker must be running.
- **End-to-end tests** (Playwright, TypeScript) drive a real browser through browsing, cart and checkout journeys. Playwright's `webServer` setting starts the AppHost itself, so the same command works locally and in CI:

```ts
// playwright.config.ts
webServer: {
  command: 'dotnet run --project src/eShop.AppHost/eShop.AppHost.csproj',
  url: 'http://localhost:5045',
  reuseExistingServer: !process.env.CI,
},
```

In GitHub Actions, eShop's Playwright workflow just checks out the code, installs .NET, Node and Chromium, and runs `npm run test:e2e` on an `ubuntu-latest` runner. There's no deployment job: the agent *is* the environment.

## Technology choices and gaps

A QA assessment of eShop recorded the main choices and their rationale, and flagged what was missing:

| Aspect | Choice | Alternatives | Rationale |
|---|---|---|---|
| Unit test framework | MSTest | xUnit, NUnit | Microsoft ecosystem alignment, enterprise features |
| Integration framework | xUnit + Aspire | Testcontainers | Better Aspire integration, container orchestration |
| Mocking library | NSubstitute | Moq, Microsoft Fakes | Cleaner syntax, better async support |
| Infrastructure testing | Real PostgreSQL | In-memory, SQLite | Production parity |
| Load testing | **Missing** | NBomber, k6 | Add NBomber for .NET alignment |
| Security testing | Basic SAST | OWASP ZAP, Checkmarx | Gap: add DAST |
| Contract testing | **Missing** | Pact, Spectral | Add for microservice contracts |

The gaps are as useful as the choices. Because the whole app starts on an agent, adding **load tests** or a **DAST scan** such as OWASP ZAP is a matter of pointing the tool at the local endpoints, with no environment to request. The repository has since added a `.spectral.yml` ruleset for OpenAPI linting. See [API testing with oasdiff, Pact and Spectral]({{ '/blog/api-testing-oas-diff-pact-spectral/' | relative_url }}).

## An execution strategy

| When | What runs |
|---|---|
| **Inner loop** (every edit) | Unit and integration tests, with coverage. |
| **Push or pull request** | Unit and integration tests with coverage, plus end-to-end tests against the AppHost on the agent. |
| **End-to-end data** | Predictable, seeded data. Use Aspire rather than a deployment to host the system. |
| **Release** | Smoke tests, performance baseline, pen tests on a production-like stage. |

## Test data with Aspire

End-to-end tests are only repeatable if the data is. eShop applies EF Core migrations and runs a **seeder** when each service starts (`AddMigration<TContext, TDbSeeder>` in [`MigrateDbContextExtensions.cs`](https://github.com/dotnet/eShop/blob/main/src/Shared/MigrateDbContextExtensions.cs)), so every fresh environment starts from a known state. Other options that work well:

- **Generate fake data** with Bogus or an AI assistant.
- **Drop and recreate** the database from a small console app or migration script.
- **Bake a trimmed backup** into a container image and start it with Testcontainers or directly from Aspire.
- **Clean up after each test** so tests stay independent.

Time spent getting this right pays you back many times over. More patterns are in [Test data and execution]({{ '/master/test-data-and-execution/' | relative_url }}).

## Bottom line

- **Run tests before you push.** End-to-end and load tests can run locally; run them when they make sense.
- **Put test runs and results in the pipeline**, including end-to-end tests on the agent.
- **Don't accept flaky tests.** Quarantine and fix them.
- **Version early** and use the git hash to trace a bug to a build.
- **Keep test data small and sanitised.**

For a hands-on walkthrough of Aspire ephemeral environments in tests, read [End-to-end tests in the inner loop with Aspire]({{ '/blog/end-to-end-tests-aspire-ephemeral-environments/' | relative_url }}).
