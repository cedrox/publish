---
title: The testing landscape
part: Landscape
order: 4
summary: Tests can be sorted by application type, approach, granularity and technique. Learn the four lenses and the automation pyramid that ties them together.
tool_types: [Unit, Integration, E2E, UI]
---

"Testing" covers a huge range of activities. Before choosing tools or writing a strategy, it helps to have a map. There are four useful ways to categorise tests, and they are independent: any test sits at a point on each of them.

## Four lenses

### 1. By application type

What you are testing changes what is practical.

| Application | What to emphasise |
|---|---|
| **Web** | Browser automation for key journeys, API tests behind the UI, cross-browser and accessibility checks. |
| **Desktop** | UI automation is slower and more fragile, so push logic into testable layers and keep UI tests few. |
| **Mobile** | Device and OS fragmentation, install and upgrade paths, offline behaviour. |
| **API / service** | Contract and integration tests dominate. Most of the value is below the UI. |
| **Background worker** | Message handling, retries, idempotency and failure recovery, tested without a UI at all. |

### 2. By approach

- **Manual**: a person explores, judges and notices. Best for exploratory, usability and one-off checks.
- **Automated**: a machine repeats it. Best for anything you will run more than a few times.

Neither is "better". Automation removes repetition so that people can spend their time on the work only people can do.

### 3. By granularity

How much of the system a test exercises, from a single function to a complete user journey: **unit → integration → end-to-end**. This is the lens behind the pyramid below.

### 4. By technique

- **White box**: the tester knows the internals and designs tests from the code structure.
- **Black box**: the tester sees only inputs and outputs and designs tests from the specification.
- **Grey box**: a mix, such as an API test that also checks the database.

## The automation pyramid

The most useful single picture in testing.

{% include diagrams/pyramid.html %}

The shape is an economic argument:

- **Unit tests** are cheap to write, run in milliseconds and point at the exact line that broke. You want many.
- **Integration (service) tests** check that components work together with real dependencies such as a database or a message broker. They are slower, so you want fewer.
- **End-to-end (UI) tests** prove that a complete user journey works. They are the slowest, the most brittle and the most expensive to maintain, so keep them to the journeys that matter most.
- **Acceptance and manual testing** sit at the top: valuable, human, and not to be automated away entirely.

A common variant adds an **acceptance** layer above the UI tests for business-readable scenarios (see Gherkin in the [glossary]({{ '/master/glossary-and-gherkin/' | relative_url }})).

### When the pyramid is the wrong shape

For systems made mostly of services that talk to each other, with little logic inside each, a pure pyramid can under-test the integrations where the real risk lives. Some teams prefer a *trophy* or *honeycomb* shape with a thicker integration layer. The principle survives: **put the most tests where feedback is fastest and failures are easiest to diagnose**.

The pyramid also has a classic failure mode, the **ice-cream cone**: few unit tests, many slow UI tests and a lot of manual checking on top. It is slow, flaky and expensive. If your suite looks like this, the fix is not more UI tests.

## How the lenses combine

A concrete example makes it click. Take a checkout API:

- *Application type*: API service.
- *Approach*: automated.
- *Granularity*: integration (the API with a real database).
- *Technique*: black box (driven only through its public contract).

That is an **automated black-box API integration test**, and now you know which tools and which pipeline stage it belongs in. The next page walks through the [types of tests]({{ '/master/types-of-tests/' | relative_url }}) one by one.
