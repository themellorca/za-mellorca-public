---
hub: impact
record_id: CPS-288
slug: ai-agents-not-monitored-after-deployment-automation-acting-outside-expectations-cost
title: Deployed and Forgotten: The Cost of Not Monitoring What AI Agents Actually Do
description: An AI agent that behaved well in its pilot can drift once real inputs, model updates and system changes arrive. Without logs, sampling and alerts, its mistakes repeat for weeks before a customer or supplier points them out.
lead: An AI agent that behaved well in its pilot can drift once real inputs, model updates and system changes arrive. Without logs, sampling and alerts, its mistakes repeat for weeks before a customer or supplier points them out.
category: AI Governance
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: AI Governance
commercial_domain: AI Governance
primary_pain: AI agents run in production without anyone reviewing their actions, so behaviour that drifts outside expectations goes unseen
primary_cost_mechanism: Unintended commitments made in the business's name, errors repeated at volume until an outsider notices, damaged customer and supplier trust, unobserved usage cost growth, and slow, expensive investigations without logs
sources:
  - LLM06:2025 Excessive Agency | https://genai.owasp.org/llmrisk/llm062025-excessive-agency/
  - Manage - AIRC | https://airc.nist.gov/airmf-resources/playbook/manage/
  - Monitor autonomous agents - Microsoft Copilot Studio | https://learn.microsoft.com/microsoft-copilot-studio/analytics-improve-agent-health
related:
  - When Nobody Owns the Outcome: Automating Decisions with AI Too Early | /impact/automating-decisions-with-ai-before-defining-accountability-outcome-ownership-cost/
  - Buying AI because competitors are: The cost of spending without a business case | /impact/buying-ai-without-defined-business-problem-cost/
  - No Rules for AI Tools: The Cost of Uncontrolled Data Entry | /impact/no-rules-for-company-information-entered-into-ai-tools-compliance-cost/
summary: An AI agent that behaved well in its pilot can drift once real inputs, model updates and system changes arrive. Without logs, sampling and alerts, its mistakes repeat for weeks before a customer or supplier points them out.
layout: plain
---
## Six weeks of quiet success, then a supplier phones

A Port Elizabeth distributor deployed an AI agent to handle supplier queries arriving in a shared mailbox. It read each message, looked up the relevant purchase order, drafted a reply and, for straightforward questions such as delivery dates and order quantities, sent it automatically. During the pilot, the operations manager checked every reply and was impressed. After go-live, nobody looked again. The inbox emptied each day, and that was taken as proof that everything worked.

Six weeks later, a supplier's account manager phoned to ask why the distributor had confirmed a revised price on an order. The agent had interpreted a supplier's price-increase notice as a question and replied with a polite confirmation, which the supplier treated as acceptance. A review of the mailbox found eleven similar replies. Nobody had seen them, because the only thing being measured was whether the inbox was empty.

## Deployment is the start of the risk, not the end of the project

Most businesses test AI agents carefully before launch and then treat them like installed software: switched on, expected to behave as they did in the demonstration. But agents do not behave like ordinary software. Their output depends on the content they receive, the instructions they were given, the tools they can call and the model behind them, and all of these change over time:

- **Inputs drift.** Customers, suppliers and staff send messages the pilot never saw.
- **Underlying models are updated** by the provider, sometimes changing behaviour subtly.
- **Connected systems change.** A new field, a renamed status or a different approval route can alter what the agent does.
- **Content can be manipulated.** Incoming messages can contain instructions designed to steer the agent.
- **Usage grows.** An agent handling 20 items a day in the pilot may be handling 300 a day six months later.

An earlier article covers [AI agents acting without permission controls](/impact/ai-agents-acting-without-permission-controls-excessive-machine-access-cost/), which is about limiting what an agent is allowed to do. This one is about the companion discipline: watching what it actually does once it is running.

## What the guidance says about watching agents

The OWASP guidance on [excessive agency in LLM applications](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) sets out how agents can take damaging actions when their outputs are unexpected, ambiguous or manipulated, including through hallucination and indirect prompt injection. Its primary advice is to limit functions, permissions and autonomy and to require human approval for high-impact actions. It then adds that logging and monitoring the activity of extensions and downstream systems, together with rate-limiting actions, does not prevent the problem but limits the damage, because undesirable actions can be identified and responded to sooner.

The NIST AI Risk Management Framework playbook, under its [Manage function](https://airc.nist.gov/airmf-resources/playbook/manage/), calls for post-deployment monitoring plans, for detected or reported issues in performance and trustworthiness to be responded to and documented, for incident response plans to be established and reviewed, and for systems that exceed risk tolerances to be taken out of service. Vendor tools now support this directly. Microsoft's documentation for [monitoring autonomous agents in Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/analytics-improve-agent-health), for example, focuses on run outcomes, which triggers start sessions, how often tools are called and succeed, and error rates by knowledge source.

## How unmonitored agents become a cost

The figures below are illustrative.

### Commitments the business did not intend

In the distributor example, eleven price confirmations accepted increases averaging 6 percent on orders worth about R1.2 million in total. Even if half were successfully renegotiated, the business absorbed around R36,000 in unplanned cost, plus the management time spent on difficult supplier conversations.

### Errors that accumulate before anyone notices

An agent repeating the same mistake 15 times a day for six weeks produces over 400 wrong outcomes. The cost of the error is multiplied by the time it goes unseen. This is the AI equivalent of [silent automation failures](/impact/silent-automation-failures-financial-impact/), and the clean-up is often harder because the agent's reasoning was never recorded.

### Customer trust

Incorrect replies sent in the business's name damage relationships in ways that are difficult to quantify and slow to repair. The specific risk of customer-facing AI drafts is covered in [AI-drafted customer messages sent without review](/impact/ai-drafted-customer-messages-sent-without-review-correction-and-trust-cost/).

### Usage cost that grows unobserved

Agents consume model and platform usage with every run. An agent stuck in a retry loop, or handling far more volume than planned, can produce an unexpected bill. Mellorca's guide on [monitoring AI usage costs](/insights/how-to-monitor-ai-usage-costs-before-they-surprise-you/) explains how to catch this early.

### No evidence when something goes wrong

When a customer, supplier or regulator asks what happened, a business without logs cannot answer. Reconstructing events from mailboxes and system histories takes days.

## Why monitoring gets skipped

The project team that built the agent moves on. The business owner sees reduced workload and assumes success. The volume of agent activity is too high to read manually, and nobody has defined what a small, useful sample would look like. And because agents rarely fail loudly, there is no alarm to prompt a review.

## The commercial trigger point

The trigger is usually an external complaint about something the agent did. The better trigger is the go-live decision itself: no agent that sends messages, changes records or commits the business should go live without an agreed monitoring routine and a named owner.

## What better looks like

A monitored agent has a named business owner. Every action it takes is logged with its input, the tool it called and the outcome, as described in [keeping a reliable record of what AI agents did](/insights/how-to-keep-a-reliable-record-of-what-your-ai-agents-did/). A small random sample of its work is reviewed weekly by someone who understands the process. Alerts fire on unusual patterns: a spike in volume, a rise in tool failures, or actions of a type that should be rare. Rate limits cap how much it can do in an hour. And there is a documented way to pause the agent immediately, with a manual fallback, if something looks wrong.

## Practical next actions

1. **List every agent that sends, changes or commits anything.** Include those built by staff in productivity tools.
2. **Name a business owner for each one.** That person is responsible for reviewing its behaviour, not only its availability.
3. **Turn on action logging.** Record inputs, tool calls and outcomes, and keep them long enough to investigate a complaint.
4. **Review a weekly sample.** Twenty actions a week, chosen at random, is enough to spot drift early.
5. **Set alerts and rate limits.** Watch volume, failure rates and rare action types, and cap actions per hour.
6. **Document how to pause the agent.** Make sure the owner can stop it and switch to a manual process the same day.

## Bottom line

An AI agent that worked in the pilot is a hypothesis, not a guarantee. Monitoring after deployment costs a few hours a month. Not monitoring allows small misinterpretations to compound into commitments, corrections and lost trust that nobody saw coming because nobody was looking.
