---
layout: post
title: "API testing that scales: OpenAPI linting, breaking-change checks and contract tests"
description: "Three complementary techniques (Spectral, oasdiff and Pact) that keep an API's design, compatibility and consumers in check without a giant end-to-end suite."
date: 2024-09-12 09:00:00 +0000
tags: [api, testing, contracts, openapi]
guide: [types-of-tests, choosing-tools, test-strategy]
---

APIs are promises. Other teams, partners and mobile apps build on top of them, and every unannounced change risks breaking someone you will never meet. Testing an API well does not mean a huge end-to-end suite; it means checking three different things with three different, fast techniques:

1. **Is the API designed consistently?** Lint the specification.
2. **Did this change break compatibility?** Diff the specification.
3. **Do the consumers still get what they expect?** Test the contract.

Each question has a cheap, automated answer.

## 1. Lint the specification with Spectral

If your API has an OpenAPI document, it can be linted like code. [Spectral](https://stoplight.io/open-source/spectral) applies rules to the specification and reports problems such as missing descriptions, inconsistent naming or missing error responses.

A small ruleset file, `.spectral.yaml`:

```yaml
extends: ["spectral:oas"]
rules:
  operation-description: error
  operation-operationId: error
  oas3-api-servers: warn
  must-have-error-responses:
    description: Every operation must document a 4xx response.
    given: "$.paths[*][*].responses"
    severity: error
    then:
      function: schema
      functionOptions:
        schema:
          type: object
          anyOf:
            - required: ["400"]
            - required: ["404"]
            - required: ["422"]
```

Run it locally or in the pull request:

```bash
npx @stoplight/spectral-cli lint openapi.yaml
```

Why it pays off: style debates move from review comments to a rule, new endpoints arrive consistent, and the specification stays good enough to generate documentation and clients from.

## 2. Detect breaking changes with oasdiff

Even a well-designed API breaks consumers when a field is removed, a type changes or an optional parameter becomes required. [oasdiff](https://github.com/oasdiff/oasdiff) compares two versions of an OpenAPI specification and lists exactly what changed, flagging the breaking changes.

```bash
# compare the specification on main with the one in this branch
oasdiff breaking origin-main-openapi.yaml openapi.yaml --fail-on ERR
```

In CI, fetch the specification from your main branch, diff it against the pull request and fail on breaking changes. Three outcomes are possible:

- **No breaking change.** The pull request proceeds.
- **A breaking change that was intended.** The author bumps the API version or follows the deprecation process, and the check is satisfied explicitly.
- **A breaking change that was not intended.** You just prevented an incident.

Typical breaking changes it catches:

| Change | Why it breaks consumers |
|---|---|
| Removing an endpoint or response field | Clients that read it fail |
| Making an optional request parameter required | Existing calls become invalid |
| Narrowing an enum or numeric range | Previously valid values are rejected |
| Changing a field type | Deserialisation fails |

The specification must reflect the real API. Generate it from the code (or generate the code from it) so that the document cannot drift.

## 3. Test the contract with Pact

A specification says what the provider *offers*. It does not say what consumers actually *use*. [Pact](https://docs.pact.io/) does consumer-driven contract testing:

1. The **consumer** test describes the requests it makes and the responses it needs, and generates a *pact* file.
2. The **provider** replays that file against the real service in its own test run.
3. A **broker** stores the contracts and tells you which versions are compatible (`can-i-deploy`).

A consumer-side test in TypeScript, sketched:

```ts
await provider
  .given("order 42 exists")
  .uponReceiving("a request for order 42")
  .withRequest({ method: "GET", path: "/orders/42" })
  .willRespondWith({
    status: 200,
    body: { id: 42, status: like("shipped") },
  })
  .executeTest(async (mock) => {
    const order = await new OrdersClient(mock.url).get(42);
    expect(order.status).toBe("shipped");
  });
```

The contract only records fields the consumer **actually reads**, so the provider is free to change everything else. That makes contract tests precise, fast and independent of a shared test environment.

## How the three fit together

| Technique | Question | Runs | Speed |
|---|---|---|---|
| Spectral | Is the design consistent? | On every change to the specification | Seconds |
| oasdiff | Did we break compatibility? | On every pull request touching the API | Seconds |
| Pact | Do consumers still work? | Consumer and provider pipelines | Under a minute |

None of them needs a deployed environment. Because they are fast and deterministic, they are good [quality gates]({{ '/master/environments-and-quality-gates/' | relative_url }}).

## What these techniques do not cover

- **Behaviour under load.** Use a load testing tool such as k6 or Azure Load Testing.
- **Security weaknesses.** Pair with scanning and fuzzing; tools like RESTler explore stateful API paths looking for crashes and bugs.
- **Business flows across several services.** Keep a *few* end-to-end tests for the critical journeys.

For tools in each category, filter the [QA Tools catalogue]({{ '/qa-tools/?type=API' | relative_url }}).

## A suggested rollout

1. Add **Spectral** with a small ruleset and fix existing violations gradually.
2. Add **oasdiff** to the pull request pipeline. This is typically the highest-value step.
3. Add **Pact** for the most critical consumer and provider pairs first.
4. Keep a handful of end-to-end tests for the journeys that earn money.

## Takeaways

- **Lint** the specification, **diff** it, and **contract-test** the consumers.
- All three are fast, run without a shared environment and fit naturally into a pipeline.
- Keep the specification truthful by generating it from, or into, the code.
- Reserve the slow, heavy tests for what only they can verify.
