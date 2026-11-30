---
layout: post
title: "Spec-driven vibe coding: what goes in the CSV?"
description: "A CSV export, three example tickets and a short team manifesto show how to give an AI room to experiment without letting it decide what the product promises."
date: 2026-10-06 12:00:00 +0000
tags: [ai, vibe-coding, agile, testing]
guide: [glossary-and-gherkin, test-strategy]
---

"Add an Export button to the ticket list." An AI assistant can turn that into a convincing demo. Click the button, open the CSV, see tickets. Now filter the list to show only open tickets and click again. Should the closed ones be in the file? A developer who heard "export the list" and a support lead who meant "send me what I'm looking at" could give different answers. Both would have approved the first demo.

That's where **spec-driven development** earns its keep. Before asking for production code, write down a small promise about what a user can do and an example that distinguishes success from a plausible mistake. You can still vibe code your way through three button designs. The spec tells you which decisions aren't the model's to make.

## Write the smallest spec that settles the disagreement

Suppose the support lead needs a CSV for the morning handover. Together you write this first version:

> **Outcome:** The lead can hand over the tickets on the current page without copying them one by one.  
> **Scope:** Export ticket ID and status, in display order. Saved reports and scheduled emails can wait.

Use three tickets and a page size of one. Ticket 17 is open, 18 is closed and 19 is open. The list is sorted by ID. With the **Open** filter active:

| When the lead exports... | The CSV contains... |
|---|---|
| Page one | The `id,status` header and `17,open` |
| Page two | The header and `19,open` |
| A search with no matches | The header only |

That tiny example does more work than "respect the current view." An export of the whole database fails because it includes 18. An export of all filtered tickets also fails because it includes 19 on page one. Nothing here dictates a CSV library or the colour of the button.

Give the assistant the example and one instruction: *Implement this slice using the existing list's filtering and ordering. Show the failing acceptance check before the change and its result afterwards.* A reviewer can open the downloaded file and compare it with the table; they don't have to reconstruct the decision from a chat.

## Let the demo change the spec

At the handover, the lead exports page one, clicks **Next**, then exports again. "Why do I need two files for one shift?" That's useful feedback, not a reason to defend the table. The team chose the page as the boundary; the lead cares about the filter.

Change the promise to **all tickets matching the active filters, in display order, regardless of page**. Now exporting from either page must produce 17 followed by 19, never 18. The empty-result example still holds. Update the two affected expectations, see them fail against the page-only implementation, then change the code. Review the revised spec, tests and implementation together. That's how a team can change its mind without leaving the next developer two conflicting definitions of “export.”

## A manifesto for agile, consistent vibe coding

Keep a short, versioned project manifest alongside the code. The feature spec says *what this export does*; the manifest records *how we make decisions across features*. Here's a working agreement a team can copy:

- **Explore freely; name the promise before shipping.** A prototype is a good place to discover the question. A demo that happens to work is not the answer.
- **Specify one observable difference at a time.** If two people mean different things by “the list,” find the smallest example where their answers differ.
- **Reuse decisions until there's a reason to change them.** Start from the product's existing filters, names and ordering. Record deliberate exceptions rather than letting each prompt invent its own convention.
- **Change our minds in the open.** When feedback overturns an example, revise the spec and its check in the same change as the code. A person owns the new expectation; the model doesn't get to move it to make a test pass.

Try this on your next feature: before prompting for code, ask a teammate for one input on which two reasonable implementations would disagree. For this export, all it took was a second page.
