---
layout: page
title: About
eyebrow: About this site
permalink: /about/
description: Who writes Elevating Software Quality, why it exists, and how to use and contribute to it.
lead: A working engineer's notebook on software quality, turned into a guide anyone can use.
---
## Why this site exists

Testing advice is usually either too abstract ("write more tests") or too tool-specific ("here is how to configure framework X"). This site tries to sit in the middle: a **structured guide** that explains *why* and *how much* before it explains *which tool*, backed by a **catalogue of tools** you can filter and compare.

It started as the material for an internal engineering guild session on *Elevating Software Quality with AI and Modern Tools* and grew into a reference that is useful beyond that room.

## What you will find here

- **[The Guide]({{ '/master/' | relative_url }})** – the backbone: test strategy, the testing landscape, environments and quality gates, test data, and AI in testing.
- **[The Blog]({{ '/blog/' | relative_url }})** – dated articles from 2024 to today, each linked back to the guide pages it builds on.
- **[QA Tools]({{ '/qa-tools/' | relative_url }})** – a filterable catalogue scored on security output, importance, implementation effort and use of AI.
- **[The Calculator]({{ '/master/qa-strategy-calculator/' | relative_url }})** – a quick way to size your QA investment from project maturity, risk, team and scale.

## About the author

I'm **Cedric Folliot**, a software engineer who spends a lot of time on test strategy, developer experience and the way AI is changing how we build and verify software. I write down what I learn so that I can reuse it and so that you can challenge it.

Connect with me on [LinkedIn](https://www.linkedin.com/in/cedricfolliot/).

## Principles

1. **Strategy before tooling.** A tool only helps if you know what risk it addresses.
2. **Risk-based, not dogmatic.** The right amount of testing depends on your context. The calculator makes that explicit.
3. **Fast feedback wins.** Push checks left, keep them deterministic, and refuse flaky tests.
4. **AI is an accelerator, not an oracle.** Agents write and explore; humans decide what "correct" means.

## Contribute

Found a mistake or want to add a tool? The site is open source on [GitHub]({{ site.github_repo }}). Tool data lives in a spreadsheet that is converted to JSON automatically; guide pages and articles are plain Markdown.
