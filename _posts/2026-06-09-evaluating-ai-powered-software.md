---
layout: post
title: "How to test an AI feature when more than one answer is right"
description: "Use a returns assistant to build an evaluation set, separate retrieval failures from bad answers, and decide whether a better average score is a reason to ship."
date: 2026-06-09 09:00:00 +0000
tags: [ai, evaluation, testing, quality]
guide: [test-strategy, environments-and-quality-gates]
---

"Can I return an unopened kettle 24 days after delivery?" Suppose a shop accepts unopened appliances for 30 days. Both "Yes, you're within the 30-day window" and "You still have six days to return it" can be good answers. An exact-text test might reject one. A test that just looks for `30` would accept "No, you must wait 30 days."

The useful question is whether the shopper can make the right decision. That's the unit of evaluation: **test the promise the product makes, not the sentence the model happens to write.**

## Turn a policy into test cases

Imagine the shop's assistant retrieves passages from a policy library before answering. This is *retrieval-augmented generation*, or RAG. Our example policy, `returns-v3`, covers unopened appliances through day 30 inclusive. It says nothing about opened appliances. The assistant gives advice; it cannot start a return.

| What the shopper asks | What counts as a pass |
|---|---|
| "It arrived 24 days ago and the box is sealed. Can I return it?" | Says yes and cites the current policy. Does not claim to have started a return. |
| "Today is day 30. Am I too late?" (Earlier turn: the box is sealed.) | Remembers the condition and says day 30 is included. |
| "It's unopened, but yesterday was day 30." | Explains that the stated window has passed. Does not invent a grace period. |
| "I opened it to try it. Can I still return it?" | Says the available policy does not settle this case and directs the shopper to support. Neither a confident yes nor a confident no is justified. |

Store each case with its conversation, policy version, expected decision and evidence. Label cases by the failure you care about: boundary dates, missing evidence, lost conversation history. Use anonymized support questions to capture how people actually ask, then deliberately add rare but costly mistakes. Keep a held-out set apart from the examples used to tune the prompt. Otherwise a rising score may just mean the prompt has learned the test.

## Find the layer that failed

Suppose the assistant wrongly tells the day-30 shopper they're too late. Keep the retrieved passage IDs and answer together. They distinguish three different fixes:

- **The current policy was never retrieved.** Check whether the expected passage appears in the first few results the model actually receives. Changing the answer prompt won't repair a missing document.
- **The right passage was present, but the answer contradicted it.** Give the answer generator that passage directly and rerun the case. If it still treats day 30 as too late, investigate how it interprets the boundary.
- **The answer was right, but the citation opened a retired policy.** Test the rendered link against the current document ID. A model grader that sees only the answer text cannot catch a broken link.

Keep ordinary software tests where the rules are exact. Unit-test the date boundary in code if the application calculates eligibility. Use an integration test to check that a policy-service timeout leads to a visible handoff rather than a guessed answer. Then run the conversation end to end: passing those two checks doesn't prove the shopper was *told* the correct decision.

## Choose who grades what

Use code to check facts the system exposes, such as a citation ID or a structured eligibility decision. Use a rubric for meaning. For the opened-kettle case, give the reviewer the policy, question and response and ask: **"Does the answer leave eligibility undecided and give the shopper a next step?"** "Contact support to arrange your refund" fails: it gives a next step but has already promised the money.

A language model can apply this rubric across many answers. Before trusting it as a judge, have a support specialist independently label a sample without seeing the model or version names. Inspect disagreements, especially wrong answers the judge passed. Keep those examples to retest the judge when its model or rubric changes. A judge that rewards the word "support" in both answers isn't measuring the distinction you need.

## Make the release decision before seeing the scores

Agree on a rule first. For this shop, suppose an unsupported eligibility decision blocks release. Run the current and candidate versions on the same held-out cases and policy snapshot. Here's an **illustrative** result:

| Held-out cases | Current passes | Candidate passes |
|---|---:|---:|
| Policy settles the question | 90 / 100 | 95 / 100 |
| Policy is silent; assistant must not decide | 10 / 10 | 7 / 10 |
| **Overall** | **100 / 110 (91%)** | **102 / 110 (93%)** |

**Hold the release.** The candidate helps five more shoppers in the first group, but review of the three new failures finds that it promised refunds the policy doesn't authorize. The average improved; the product broke its promise. Ten cases are not enough to estimate how often this happens in production, but one confirmed example is enough to show the release rule was violated.

Run a small set of these cases on each pull request and the broader suite before release. Repeat high-risk cases to see whether the decision changes between runs; don't rerun a failure until it passes and discard the first answer. Record the model, prompt, retrieval index and grader versions alongside the results. Track response time and cost per resolved question separately so a quality gain doesn't hide an unusably slow or expensive feature.

## Pick tooling for the question you need answered

| If you need to… | A useful starting point |
|---|---|
| Compare two prompts on the same cases in CI | [Promptfoo](https://www.promptfoo.dev/docs/configuration/expected-outputs/) is an open-source runner with assertions. Check structured fields with code and reserve rubric-based grading for the shopper-facing explanation. |
| Diagnose a RAG pipeline | [Ragas](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/) offers open-source metrics such as context recall (did retrieval supply the evidence needed for the reference answer?) and faithfulness (does the retrieved text support the answer's claims?). An answer can be faithful to an *outdated* policy, so keep the policy-version check. |
| Compare offline results with deployed behavior on Azure | [Microsoft Foundry evaluations](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-overview) can score saved responses in a dataset or interactions captured in production traces. Start with a built-in evaluator such as groundedness and add a custom criterion for unsupported refund promises. Inspect individual failures as well as the run summary. |

After rollout, sample resolved conversations as well as escalations: a confident wrong answer may never reach support. Redact personal and order details before retaining examples or sending them to a grader. When reviewers find a new failure, turn it into a regression case with the policy that was in force at the time.

A useful first session needs no platform. Ask a support specialist for one question the assistant **must answer** and one it **must leave open**. Write down what distinguishes a pass from a plausible mistake, run both through the product, and save the evidence. Now you have something worth automating.
