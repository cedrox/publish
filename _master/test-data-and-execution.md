---
title: Test data and execution
part: Practice
order: 8
summary: Run tests before you push, keep them deterministic and versioned, and build test data you can trust, minimise and safely throw away.
tool_types: [Mock, Data, Test Rutime]
---

Good tests can still be wrecked by how they are run and what data they use. These practices keep a suite trustworthy as it grows.

## Executing tests

### Run them before you push

The cheapest place to find a failure is on your own machine, before anyone else is affected. Make the fast suite one command, keep it under a few minutes and run it before every push. If running tests locally is painful, people stop doing it, so fix the pain rather than the habit.

### Keep them deterministic

A test that sometimes fails for no reason is a **flaky test**, and it is corrosive: people learn that red does not mean broken. Common causes and cures:

| Cause | Cure |
|---|---|
| Fixed sleeps and timing assumptions | Wait for a condition, not for a duration. Use the framework's built-in waiting. |
| Shared state between tests | Isolate: fresh data, fresh containers, no ordering dependency. |
| Real clocks, random values, network calls | Inject a clock and seeds. Fake external services. |
| Environment drift | Define the environment as code and recreate it for each run. |
| Resource contention in parallel runs | Give each test its own data, ports and schema. |

Adopt a **zero-tolerance policy**: a flaky test is quarantined within a day, fixed or deleted within a week. A quarantine list that grows forever means the policy is not working.

### Version everything by commit

Tie results to what was tested. Build the artifact once, tag it with the **git commit hash**, and run every stage against that same artifact. When a test fails, you know exactly which code it ran against, and when production misbehaves you know exactly which tests that code passed.

### Put results in the pipeline

Results belong where people already look: in the pull request and the pipeline run. Publish them in a standard format (JUnit XML or TRX), show failures inline, and keep history so you can spot slow and flaky tests over time.

### Make the suite fast

- **Parallelise** across tests and across machines.
- **Run in tiers**: fast tests on every push, slower ones on merge, slowest nightly or before release.
- **Cache** dependencies and build output.
- **Run only what changed** when your tooling can map code to tests safely.

## Test data

### Prefer generating data over copying it

Each test should create the data it needs and leave nothing behind. Libraries that generate realistic fake data (for .NET, **Bogus**; most languages have an equivalent) make this readable and cheap, and AI-assisted generation can produce richer, more varied datasets for exploratory work.

Use **builders** or **object mothers** so that a test states only the values that matter to it:

```csharp
var order = new OrderBuilder()
    .WithCustomer(premium: true)
    .WithItems(3)
    .Build();
```

### Use real dependencies, disposed of afterwards

For anything touching storage, run a real database in a container for the test run. Apply the same **migrations** your production database uses, so the schema under test is the real one. Then use **seeders** to load the reference data every test needs, and per-test setup for the rest.

### Minimise and sanitise

- **Use the smallest dataset that proves the point.** Large datasets slow every run and hide intent.
- **Never use raw production data in tests.** If you must derive test data from production, anonymise or synthesise it first and remove personal data completely.
- **Keep secrets out of test code and test data.** Use environment variables or a secret store, and rotate anything that leaks.
- **Treat test data as code.** Review it, version it and keep it next to the tests that use it.

### Data for different test types

| Test type | Data approach |
|---|---|
| Unit | Inline values or builders. No external data. |
| Integration | Containerised database, migrations, seeder for reference data. |
| E2E | A known seeded state per run, plus unique identifiers per test. |
| Performance | Realistic volume and distribution, generated in bulk, never production copies. |

## A short checklist

- The fast suite runs with one command and finishes in minutes.
- There are no flaky tests in the main branch.
- Artifacts are built once and tagged by commit hash.
- Results appear in the pull request.
- Each test creates and cleans up its own data.
- No production data or secrets live in the repository.
