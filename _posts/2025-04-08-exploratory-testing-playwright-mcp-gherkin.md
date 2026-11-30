---
layout: post
title: "Exploratory testing with Playwright MCP and Gherkin"
description: "How to let an AI agent explore your web application from a plain-language scenario, what to expect, and how to turn the findings into reliable tests."
date: 2025-04-08 10:00:00 +0000
tags: [ai, playwright, exploratory-testing, gherkin]
guide: [ai-in-testing, glossary-and-gherkin, types-of-tests]
---

Exploratory testing is where people shine: you learn the product while you test it, notice what feels off and follow the thread. It is also expensive and hard to scale. The [Playwright MCP server](https://github.com/microsoft/playwright-mcp) opens an interesting middle path: an AI agent can drive a real browser, look at the page, act and report back. This post shows how to set it up, how to brief the agent with Gherkin and, importantly, how to keep the result trustworthy.

## What MCP and Playwright MCP are

The **Model Context Protocol (MCP)** is an open standard that lets an AI assistant call external tools. The **Playwright MCP server** exposes browser actions (navigate, click, type, take a snapshot) as tools. Instead of reading screenshots, the agent receives a structured **accessibility snapshot** of the page, which is compact, precise and cheap to reason about.

The result: an assistant that can open your app, try things and tell you what happened.

## Setup

Add the server to your MCP-aware client. The configuration is the same shape in most tools:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

Run it against a **non-production** environment with **test accounts**. An agent that clicks around will also click "Delete".

## Briefing the agent with Gherkin

Free-form prompts such as "test the checkout" produce free-form results. A [Gherkin]({{ '/master/glossary-and-gherkin/' | relative_url }}) scenario gives the agent a precise goal and gives you a readable record:

```gherkin
Feature: Checkout
  Scenario: A returning customer pays by card
    Given I am signed in as "test.customer@example.com"
    And my basket contains 2 items
    When I check out and pay with the test card
    Then I see an order confirmation with an order number
    And the basket is empty
```

A prompt that works well:

> Using the Playwright browser tools, explore this scenario against the staging site. Follow the steps, then spend a few minutes on variations: empty fields, back button, double-click, very long input, unusual characters. For each issue report: what you did, what you expected, what happened, and the page URL. Do not delete or modify any data other than your own test basket.

Three details make the difference:

1. **The scope is stated.** "This scenario, then variations."
2. **The report format is fixed.** Steps, expected, actual, URL.
3. **The boundaries are explicit.** What the agent must not touch.

## What you get back

In practice an agent run tends to surface three kinds of finding:

- **Real defects.** A validation message missing on one field, a button that stays enabled while a request is in flight.
- **Usability and accessibility observations.** Unlabelled controls, confusing error text, focus lost after an action. The accessibility snapshot makes these visible.
- **Noise.** Misread pages, a step it could not perform, or behaviour that is actually intended.

That mix is normal. Treat the output as **leads**, not verdicts. A person triages: confirm, reproduce, discard.

## Turning findings into tests

The valuable part of exploration is what you keep. For each confirmed issue:

1. **Reproduce it manually** or with a script.
2. **Write a deterministic Playwright test** that fails because of the bug.
3. **Fix the bug**, and watch the test pass.
4. **Add the test to the regression suite.**

The agent can help with step 2: ask it to turn its own session into a Playwright test, and then review and tidy the result. Prefer role-based locators, which are resilient and mirror how users and assistive technology see the page:

```ts
import { test, expect } from "@playwright/test";

test("basket is empty after checkout", async ({ page }) => {
  await page.goto("/basket");
  await page.getByRole("button", { name: "Pay by card" }).click();
  await expect(page.getByRole("heading", { name: "Order confirmed" })).toBeVisible();
  await expect(page.getByTestId("basket-count")).toHaveText("0");
});
```

## Where this fits, and where it doesn't

**Good uses**

- Exploring a new feature before it is "done".
- Broad smoke checks after a big refactor.
- Finding accessibility and usability issues quickly.
- Generating a first draft of end-to-end tests.

**Poor uses**

- **A release gate.** Output varies from run to run. Gate on deterministic tests.
- **Anything touching real data or production.**
- **Replacing a human tester's judgement** about whether the product feels right.

## Practical tips

- **Keep sessions short and focused.** One feature or journey per run.
- **Give it realistic test data** and a way to reset state between runs.
- **Read the transcript.** What the agent *tried* is as informative as what it reported.
- **Run it more than once.** Different runs explore different variations; the overlap is where the real issues are.
- **Watch your data policy.** Only point agents at systems and data you are allowed to expose to the tool you use.

## Takeaways

- Playwright MCP lets an AI agent **explore** a web app via structured page snapshots.
- **Gherkin** is a clear way to set the goal and keep a readable record.
- Treat results as **leads**; promote the valuable ones into **deterministic tests**.
- Do not use agent exploration as a release gate; use it to find what scripts did not think to check.

The guide page on [AI in testing]({{ '/master/ai-in-testing/' | relative_url }}) covers the broader picture, including how to keep a human in the loop.
