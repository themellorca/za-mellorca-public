---
hub: patterns
record_id: PAT-395
slug: when-agents-create-more-exceptions-than-they-remove
title: When Agents Create More Exceptions Than They Remove
description: Some AI agents leave staff busier, because people now fix, reverse and explain the agent's actions as well as handling the cases it passes on. How to measure net exception work and narrow scope.
lead: Some AI agents leave staff busier, because people now fix, reverse and explain the agent's actions as well as handling the cases it passes on. How to measure net exception work and narrow scope.
category: AI Readiness, Agents & Intelligent Operations
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: AI Readiness, Agents & Intelligent Operations
pattern_family: AI Readiness, Agents & Intelligent Operations
observable_condition: After an AI agent goes live, staff are busier than before, spending growing time fixing, cancelling and explaining actions the agent took, as well as handling the cases it cannot classify.
primary_identification: Agent-generated exceptions: the agent's autonomy and design do not match the real variation in the work, its actions take effect before errors can be caught, and only completed cases are measured, so clean-up work stays invisible.
commercial_value_dimensions: Capacity, operating cost, customer experience and credibility of further automation
sources:
  - Building Effective AI Agents | https://www.anthropic.com/engineering/building-effective-agents
  - People + AI Guidebook | https://pair.withgoogle.com/chapter/errors-failing/
related:
  - Why Agentic Work Requires Clear Human Handoffs | /patterns/why-agentic-work-requires-clear-human-handoffs/
  - When Nobody Knows Who Is Accountable for AI-Executed Work | /patterns/when-nobody-knows-who-is-accountable-for-ai-executed-work/
  - When Employees Build Unapproved Agents to Fill Process Gaps | /patterns/when-employees-build-unapproved-agents-to-fill-process-gaps/
summary: Some AI agents leave staff busier, because people now fix, reverse and explain the agent's actions as well as handling the cases it passes on. How to measure net exception work and narrow scope.
layout: plain
---
## Observable condition

A Cape Town property management company deploys an AI agent to handle tenant maintenance requests. The agent reads each WhatsApp message or email, classifies the problem, checks the lease, books a contractor from the approved list and confirms the appointment with the tenant. In the demonstration, it handled every sample request without help.

Three months later, the maintenance coordinator is busier than before. The agent routes anything it cannot classify to her, and tenants describe problems in many ways it was not prepared for. It sometimes books a plumber for an electrical fault because the tenant mentioned a geyser. It books contractors for units where the lease makes the tenant responsible, and those bookings have to be cancelled and explained. Two tenants received appointment confirmations for the wrong property. Each of these needs a person to notice, unwind and repair, and some only surface when a contractor phones from the wrong address.

Before the agent, the coordinator handled maybe a handful of awkward requests a day. Now she handles the awkward requests plus a new category: cases the agent made worse.

## Realisation

The realisation is that an agent does not only remove exceptions; it can also create them. Some are cases it cannot handle and passes on. Others are cases it handled wrongly, which are more expensive because someone has to discover the mistake, reverse what was done and repair the customer relationship. A third type is invisible at first: errors nobody notices until they cause trouble further down the line.

Whether an agent reduces or increases exception work depends on how variable the process is, how much of that variation the agent was designed for, and whether its actions can be checked before they take effect. Counting the cases the agent completes says little. The useful number is the total exception work for the process, before and after.

**Realisation prompt:** since the agent went live, how many hours a week do people spend fixing, reversing or explaining what it did, and how does that compare with the exception work the process had before?

## Identification

This is a pattern of agent-generated exceptions. The visible symptom is staff who seem busier after automation, with a growing share of their time spent cleaning up. The common assumption is that the agent needs better instructions. The structural cause is usually a mismatch between the agent's design and the real variation in the work, combined with actions that take effect before anyone can catch an error.

It is related to [manual exceptions becoming the normal process](/patterns/when-manual-exceptions-become-the-normal-process/), where workarounds quietly replace the official route. Here the exceptions are produced by the automation itself, so they grow as the agent handles more volume.

## Diagnosis

- **The agent was tested on clean examples.** Real requests are messier, more varied and more ambiguous than the samples used to judge it.
- **Autonomy exceeds what the task needs.** A fixed sequence of steps was given to an agent that decides its own path, so it makes choices a simple rule would never make.
- **Actions are irreversible or costly to reverse.** Bookings, messages and orders go out immediately, so each error becomes a repair job instead of a correction.
- **Wrong assumptions go unnoticed.** The agent misreads what the customer wanted and proceeds confidently, so neither the agent nor the staff see the error until later.
- **Exception work is not counted.** The business tracks completed cases, not hours spent on clean-up, so the cost of agent errors is invisible in the reporting.

Two pieces of design guidance help explain this. Anthropic's engineering note on [building effective agents](https://www.anthropic.com/engineering/building-effective-agents) distinguishes predefined workflows, which suit well-defined tasks, from agents that direct their own steps, and warns that autonomy brings higher costs and the potential for compounding errors. Google's People + AI Guidebook chapter on [errors and graceful failure](https://pair.withgoogle.com/chapter/errors-failing/) describes context errors, where a system makes wrong assumptions about what the user wants, and background errors that neither the user nor the system registers. Both describe the clean-up work landing on the maintenance coordinator's desk.

## Commercial impact

The commercial value at stake is capacity, cost, customer experience and the credibility of further automation.

Capacity shrinks rather than grows when skilled staff spend their day unwinding agent actions. The people best able to handle genuine exceptions are the ones pulled into repairs.

Cost rises in direct and indirect ways: cancelled call-outs, wasted contractor visits, credit notes and the management time spent on complaints.

Customer experience suffers because agent errors are often more confusing than delays. A tenant who receives a confident confirmation for the wrong address loses trust faster than one who waits a day for a reply.

Credibility suffers too. When the team experiences automation as extra work, support for the next improvement drops, even where it would be well suited.

## Common misidentification

The first response is usually to keep adjusting the agent's instructions. That can help with specific mistakes, but if the process is highly variable and the actions irreversible, better instructions alone will not bring the exception work down.

A second response is to blame staff for not trusting the agent. Their caution is often a reasonable reaction to clean-up work they can see and management cannot.

A third is to switch the agent off entirely. Sometimes that is right, but often a narrower scope would keep most of the benefit with far fewer errors.

## Possibility

In a better state, the business measures net exception work for each automated process: cases passed on, cases reversed, and hours spent on both, compared with the period before the agent. The agent handles only the parts of the work where variation is low and actions can be checked or undone. Higher-risk actions, such as bookings with a cost or messages to customers about money, are proposed by the agent and confirmed by a person, or follow fixed rules. Errors are recorded by type so that design changes target the most expensive ones.

Sometimes the answer is that an agent was the wrong tool. The Insight on [when an AI agent is overkill](/insights/when-an-ai-agent-is-overkill/) sets out when a simpler workflow or rule would do the job with less risk.

## Intervention

Start by measuring, then narrow. Most businesses can reduce agent-generated exceptions quickly by restricting scope and adding confirmation to the costly actions, before spending more on the agent itself. Design help of this kind sits within [business automation and AI workflows](/services/business-automation-ai-workflows/), and wider reading is collected under [AI and automation](/topics/ai-and-automation/).

## Practical next actions

1. **Count the clean-up.** For two weeks, ask staff to log every case they had to fix, reverse or explain because of the agent, and how long it took.
2. **Compare with before.** Estimate the exception workload for the same process before the agent, even from memory or old tickets.
3. **Classify the errors.** Group logged cases into handed-on, wrongly handled and found later, and rank the groups by time and cost.
4. **Narrow the scope.** Remove request types that produce the most expensive errors from the agent's remit until they can be handled reliably.
5. **Add confirmation to costly actions.** Let the agent prepare bookings, orders or customer messages with a cost attached, and have a person or a fixed rule confirm them.
6. **Review monthly.** Track net exception hours alongside completed cases and decide each month whether to widen, keep or reduce the agent's scope.

## Common questions

### Is it normal for exception work to rise at first?

Some extra work during the first weeks is common while the agent meets real cases. The warning sign is when it keeps rising, or when a growing share of it is repairing actions the agent already took.

### Should we replace the agent with a better model?

Not before measuring where the errors come from. If they come from variable inputs and irreversible actions, a different model may make the same kinds of mistakes, and narrowing scope or adding confirmation will usually help more.

### How do we find errors nobody has noticed yet?

Sample completed cases regularly and check them against the source request and the records. Asking the people downstream, such as contractors or finance, what they have had to correct also uncovers hidden errors.

## Diagnostic questions

- How many hours a week go into fixing, reversing or explaining agent actions?
- Which agent actions take effect immediately and are costly to undo?
- Was the agent tested on real, messy requests or on clean samples?
- Does anyone report net exception work, or only completed cases?
- Would a fixed workflow handle part of this process with fewer errors?

## Article summary

An AI agent can add exception work as easily as it removes it, especially in variable processes where it acts immediately and its errors surface later. When businesses count only the cases agents complete, the time staff spend unwinding mistakes stays hidden and the automation looks more successful than it is. Measuring net exception work, narrowing scope and adding confirmation to costly actions turns the agent back into a source of capacity. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can look at where your automation is creating work and how Mellorca may be able to help.
