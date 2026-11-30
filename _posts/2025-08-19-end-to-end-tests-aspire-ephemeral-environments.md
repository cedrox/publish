---
layout: post
title: "End-to-end tests in the inner loop with Aspire ephemeral environments"
description: "Describe your whole distributed application in code, start it for a test run, and tear it down afterwards. Realistic end-to-end tests without a shared test environment."
date: 2025-08-19 09:00:00 +0000
tags: [aspire, dotnet, e2e, environments]
guide: [environments-and-quality-gates, eshop-and-aspire, test-data-and-execution, testing-landscape]
---

Shared test environments are a classic bottleneck. They drift from production, someone else's test run corrupts your data, and "it works on staging" tells you little about what you just changed. The alternative is an **ephemeral environment**: a complete, isolated copy of the system that exists for the duration of a test run and then disappears.

[.NET Aspire](https://learn.microsoft.com/dotnet/aspire/) makes this practical for .NET applications because the *application model* (services, databases, caches, queues and how they connect) is already described in code. The same description that runs your app locally can start it for a test.

## The problem with shared environments

| Problem | Effect |
|---|---|
| Shared mutable state | Tests interfere with each other and with manual testing |
| Configuration drift | Staging no longer resembles production |
| Slow feedback | You wait for a deployment before you can test |
| Contention | One environment, many teams, long queues |

Ephemeral environments remove most of that: every run starts from a known state and nobody else touches it.

## The idea

An Aspire **AppHost** declares the pieces of your system:

```csharp
var builder = DistributedApplication.CreateBuilder(args);

var db = builder.AddPostgres("pg").AddDatabase("orders");
var cache = builder.AddRedis("cache");

var api = builder.AddProject<Projects.Orders_Api>("api")
    .WithReference(db)
    .WithReference(cache)
    .WaitFor(db);

builder.AddProject<Projects.Orders_Web>("web")
    .WithReference(api)
    .WaitFor(api);

builder.Build().Run();
```

For tests, the `Aspire.Hosting.Testing` package lets a test project **start that same AppHost**, wait for resources to become healthy, call the services and dispose of everything afterwards.

## A test that starts the whole system

```csharp
using Aspire.Hosting.Testing;
using Microsoft.Extensions.DependencyInjection;

public class OrdersEndToEndTests
{
    [Fact]
    public async Task Created_order_can_be_read_back()
    {
        var builder = await DistributedApplicationTestingBuilder
            .CreateAsync<Projects.Orders_AppHost>();

        await using var app = await builder.BuildAsync();
        await app.StartAsync();

        await app.Services.GetRequiredService<ResourceNotificationService>()
            .WaitForResourceAsync("api", KnownResourceStates.Running)
            .WaitAsync(TimeSpan.FromSeconds(60));

        using var client = app.CreateHttpClient("api");

        var created = await client.PostAsJsonAsync("/orders",
            new { sku = "ABC-123", quantity = 2 });
        created.EnsureSuccessStatusCode();

        var location = created.Headers.Location!;
        var order = await client.GetFromJsonAsync<OrderDto>(location);

        Assert.Equal("ABC-123", order!.Sku);
    }
}
```

What happens: the AppHost starts the database and cache as containers, starts your services with the correct connection settings, and the test talks to the real thing. When the test ends, everything is disposed.

The API surface has evolved between Aspire releases, so check the [documentation](https://learn.microsoft.com/dotnet/aspire/) for the version you use rather than copying signatures verbatim.

## Adding a browser

The same pattern extends to UI tests: start the AppHost, resolve the web frontend's URL and point a Playwright test at it. Your end-to-end tests then cover the browser, the web app, the API and a real database, with nothing mocked and nothing shared.

```csharp
var url = app.GetEndpoint("web");
await page.GotoAsync(url.ToString());
await page.GetByRole(AriaRole.Link, new() { Name = "Orders" }).ClickAsync();
```

## Keeping runs fast and deterministic

- **Test through the front door, set up through the back door.** Seed data with API calls or database scripts, not by clicking through the UI.
- **Isolate data per test.** Unique identifiers (a GUID in the name) make parallel tests independent.
- **Use realistic, generated data.** Libraries like Bogus produce plausible values with repeatable seeds.
- **Wait on state, never on time.** Wait for health and for specific conditions instead of sleeping.
- **Reuse the environment within a test class.** Starting once per class (a shared fixture) is a good balance between isolation and speed.

## The same model in the pipeline

Because the environment is code, it runs wherever your tests run: your laptop, a pull request build, a nightly job. Container images are the only prerequisite. That brings tests closer to the developer:

| Where | What runs | Benefit |
|---|---|---|
| **Inner loop** (laptop) | Targeted end-to-end tests for the feature you are changing | Feedback before you commit |
| **Pull request** | Critical-path journeys against an ephemeral environment | Catches integration breakage before merge |
| **After merge** | Broader suite, plus performance baselines | Confidence before promotion |

This is the "shift left" idea in action: the realistic checks move to where the change is made.

## Trade-offs

- **Startup cost.** Starting containers takes seconds to minutes; keep the end-to-end layer small and rely on [unit and integration tests]({{ '/master/testing-landscape/' | relative_url }}) for breadth.
- **Container availability.** CI agents need a container runtime.
- **Third-party dependencies.** External services still need fakes or sandboxes; model them as stand-ins in the AppHost.
- **Not a production replica.** Scale, networking and real data volumes differ. Keep some tests in a production-like environment.

## Takeaways

- An **ephemeral environment** gives each run an isolated, known-state system.
- With Aspire, the **application model you already have** becomes the test environment.
- Keep end-to-end tests **few, realistic and deterministic**: seed through APIs, isolate data, wait on state.
- Run the same tests from the **inner loop to the pipeline**, so feedback arrives while the change is still fresh.

More on environments and when to use each is in the guide page [Environments and quality gates]({{ '/master/environments-and-quality-gates/' | relative_url }}).
