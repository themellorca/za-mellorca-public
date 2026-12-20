---
hub: insights
record_id: INS-218
slug: how-to-review-ai-agent-performance-over-time
title: How to Review AI Agent Performance Over Time
description: An AI agent that performed well at launch can quietly get worse as customers, data, policies and models change. A practical review routine covering outcome measures, case sampling, cost, escalations and drift, and what to do when the numbers move.
lead: An AI agent that performed well at launch can quietly get worse as customers, data, policies and models change. A practical review routine covering outcome measures, case sampling, cost, escalations and drift, and what to do when the numbers move.
category: AI Agents
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: AI Agents
sources:
  - MLOps: Continuous delivery and automation pipelines in machine learning - Cloud Architecture Center - Google Cloud Documentation | https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning
  - Google SRE - Defining slo: service level objective meaning | https://sre.google/sre-book/service-level-objectives/
  - Building Effective AI Agents | https://www.anthropic.com/engineering/building-effective-agents
related:
  - How to Define Boundaries for AI Agents | /insights/how-to-define-boundaries-for-ai-agents/
  - When an AI Agent Is Overkill | /insights/when-an-ai-agent-is-overkill/
  - Why AI Agents Need Kill Switches and Boundaries | /insights/why-ai-agents-need-kill-switches-and-boundaries/
summary: An AI agent that performed well at launch can quietly get worse as customers, data, policies and models change. A practical review routine covering outcome measures, case sampling, cost, escalations and drift, and what to do when the numbers move.
layout: plain
---
The launch of an AI agent usually comes with careful testing. The team checks a set of examples, fixes the instructions, confirms the agent behaves and switches it on. Then attention moves elsewhere. Six months later, the agent is handling a different mix of cases, drawing on updated documents, running on a newer version of the underlying model and dealing with customers who have learned how to talk to it. Nobody has checked whether it is still performing as it did at launch.

AI agents need a review routine, not just a launch test.

## Why performance changes

Google Cloud's guidance on [MLOps](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) notes that models can decay in more ways than conventional software and can fail to adapt to changes in the data that describes their environment. It recommends actively monitoring model quality in production and acting when data distributions change significantly or performance drops. For a business agent, the changes are familiar: new products, revised prices, updated policies, seasonal shifts in customer queries, changes to connected systems and vendor updates to the model itself.

Agents add a further risk. Because they take several steps, a small decline in one step can compound. Anthropic's guide to [building effective agents](https://www.anthropic.com/engineering/building-effective-agents) notes that the autonomy of agents brings the potential for compounding errors and recommends extensive testing in sandboxed environments. That testing should not stop at launch.

## Choose a few measures that matter

Google's Site Reliability Engineering book, in its chapter on [service level objectives](https://sre.google/sre-book/service-level-objectives/), advises starting from what users care about, choosing a handful of representative indicators rather than many, and using percentiles rather than averages because averages can hide poor experiences. For an agent, a good set usually includes:

- **Outcome rate.** The share of cases the agent resolved correctly without a person, checked against a sample.
- **Escalation rate.** The share passed to people, and the reasons.
- **Correction rate.** The share of the agent's outputs that people changed before or after they took effect.
- **Time.** How long cases take, using the ninetieth percentile rather than the average.
- **Cost per case.** Usage charges divided by cases handled.
- **Complaints.** Customer or staff complaints linked to the agent.

## Sample real cases every month

Numbers show that something has changed; samples show what. Each month, the operational owner or a delegate reviews a random sample of cases, perhaps twenty to fifty depending on volume, and grades each one: correct, acceptable, poor or harmful. Add a deliberate sample of escalated and corrected cases, because that is where problems concentrate. Record the grades so that trends are visible over time.

## Keep a fixed test set

Alongside live samples, keep a set of known cases with agreed correct answers, including tricky and edge cases from the past. Run the agent against this set after any change to its instructions, tools, connected systems or underlying model, and at least quarterly even when nothing has changed. If its score falls, investigate before the decline reaches customers.

## Look for drift in the inputs

Track what the agent is being asked to do. If the mix of case types shifts, for example a new product line generating unfamiliar queries, the agent's instructions or knowledge may need updating even if its measures still look healthy. A simple monthly count of cases by category is usually enough to spot this.

Keep a short change log next to these counts. Note every update to the agent's instructions, tools, permissions and source documents, every change to connected systems and any model update announced by the vendor. When a measure moves, the log is the first place to look, and it often turns a long investigation into a quick comparison of dates.

## Act on what you find

Decide in advance what each kind of finding triggers:

- a measure drifting gradually prompts a review of instructions and source documents;
- a sudden drop prompts an immediate check of recent changes and, if needed, a pause;
- a rising escalation rate in one category suggests narrowing the agent's scope there;
- rising cost per case with flat quality suggests the agent is taking unnecessary steps;
- persistently poor results despite fixes suggest the task is not suited to an agent.

## An illustration

Consider a hypothetical Johannesburg payroll bureau whose agent answered employees' payslip queries for client companies. Its monthly review showed a stable outcome rate until February, when corrections rose sharply. The case sample revealed that the agent was explaining tax deductions using the previous tax year's tables, which had been left in its knowledge base after the annual update. The owner replaced the documents, added the new tables to the fixed test set, and added a step to the bureau's year-end checklist to update the agent's sources.

## Make it a routine

Put the review in the calendar: a monthly session of an hour for the operational owner, a quarterly deeper review with the technical owner, and an annual decision on whether the agent should continue, change or be retired. Our articles on [why AI agents need observability](/insights/why-ai-agents-and-automated-workflows-need-observability/) and [monitoring AI usage costs](/insights/how-to-monitor-ai-usage-costs-before-they-surprise-you/) cover the data you will need. Related guides sit under our [AI and automation topic](/topics/ai-and-automation/), and our [managed digital operations service](/services/managed-digital-operations/) can run the technical side of the routine for you.

## Practical next actions

1. Choose four to six measures for each agent, including outcome, escalation, correction, time, cost and complaints.
2. Review a random sample of real cases monthly and grade each one consistently.
3. Build a fixed test set of known cases and rerun it after every change and at least quarterly.
4. Count cases by category each month to spot changes in what the agent is asked to do.
5. Agree in advance what each kind of finding triggers, from a document update to a pause or retirement.

## Common questions

### How large should the monthly sample be?

Large enough to catch common problems, typically twenty to fifty cases for a small business agent. Increase it for high-risk work or after a change, and include escalated and corrected cases deliberately.

### What if the vendor updates the model without telling us?

Run your fixed test set regularly, not only after your own changes. A drop in its score with no internal change is a sign that something underneath has shifted.

### Who should do the review?

The operational owner, who understands what a good outcome looks like, supported by the technical owner for anything that needs changes to the agent itself.
