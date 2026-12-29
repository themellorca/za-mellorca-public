---
hub: patterns
record_id: PAT-396
slug: why-every-ai-workflow-needs-an-escalation-design
title: Why Every AI Workflow Needs an Escalation Design
description: A route from AI to a person is not an escalation design. Severity levels, response times, decision authority, pattern watching and the power to pause the AI decide whether serious cases are caught in time.
lead: A route from AI to a person is not an escalation design. Severity levels, response times, decision authority, pattern watching and the power to pause the AI decide whether serious cases are caught in time.
category: AI Readiness, Agents & Intelligent Operations
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: AI Readiness, Agents & Intelligent Operations
pattern_family: AI Readiness, Agents & Intelligent Operations
observable_condition: Every case an AI workflow cannot handle enters one queue at the same priority, so serious cases wait behind routine ones and a systemic AI fault is worked through as many separate tickets.
primary_identification: Flat escalation: triggers, severity levels, response times, decision authority and responsibility for spotting patterns across cases were never defined, and nobody is authorised to pause the AI.
commercial_value_dimensions: Operational and regulatory risk, customer experience, resilience and management time
sources:
  - Plan: Your cyber incident response processes | https://www.ncsc.gov.uk/collection/incident-management/cyber-incident-response-processes
  - Monitor conversational agent effectiveness - Microsoft Copilot Studio | https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-improve-agent-effectiveness
  - Google SRE - Incident Management: Key to Restore Operations | https://sre.google/sre-book/managing-incidents/
related:
  - Why AI Readiness Is an Operating Model Question | /patterns/why-ai-readiness-is-an-operating-model-question/
  - When Nobody Knows Who Is Accountable for AI-Executed Work | /patterns/when-nobody-knows-who-is-accountable-for-ai-executed-work/
  - Why Agentic Work Requires Clear Human Handoffs | /patterns/why-agentic-work-requires-clear-human-handoffs/
summary: A route from AI to a person is not an escalation design. Severity levels, response times, decision authority, pattern watching and the power to pause the AI decide whether serious cases are caught in time.
layout: plain
---
## Observable condition

A Johannesburg medical supplies distributor uses an AI assistant to answer order and delivery queries from pharmacies and clinics. When it cannot help, it says it will "pass this to the team" and creates a ticket. Every ticket looks the same. A pharmacist asking whether an invoice can be re-sent sits in the same list, with the same flag, as a clinic reporting that a delivery of temperature-sensitive stock arrived warm.

One Monday, the assistant starts giving several customers the wrong delivery dates because a route change was not loaded into the system it reads from. Each conversation produces an ordinary ticket. The service team works through them one at a time, in order of arrival, without realising for most of the day that they are looking at one problem affecting dozens of customers. Nobody has the authority, or even the idea, to pause the assistant while the data is fixed.

The business has a route from the AI to people. It does not have an escalation design: no levels, no severity, no rule for who must be told, how fast, or when the AI itself should stop.

## Realisation

The realisation is that sending work to a person is not the same as escalating it. A handoff moves a case. An escalation decides how serious the case is, who must act, how quickly, and with what authority. AI workflows need both, and they need a second kind of escalation that manual processes rarely had: escalation about the AI's own behaviour, when a pattern of failures shows that the system, not the individual case, is the problem.

Without that design, every problem enters the same queue at the same priority. Urgent cases wait behind routine ones, repeated failures look like isolated tickets, and nobody is clearly allowed to stop the system.

**Realisation prompt:** if your AI workflow started giving wrong answers at nine in the morning, at what point would someone with authority know, and who would decide to pause it?

## Identification

This is a pattern of flat escalation in AI workflows. The visible symptom is a single undifferentiated queue of "needs human" cases, with serious incidents discovered late. The common assumption is that a route to a person is enough. The structural cause is that triggers, severity levels, response times and decision authority were never defined, and no one is responsible for spotting patterns across cases.

The handoff itself, what context travels with a case and who receives it, is covered in the Insight on [how to escalate automation exceptions to humans](/insights/how-to-escalate-automation-exceptions-to-humans/). This pattern is about the layer above it: deciding which cases are serious, who must hear about them, and when the workflow itself is escalated.

## Diagnosis

- **No severity levels.** All escalations are treated alike, so a safety or money problem has the same priority as a routine request.
- **Triggers mix intended and unintended escalations.** Cases passed on by design, such as a value above a limit, are not distinguished from cases where the AI failed, so failure rates are invisible.
- **No pattern detection.** Nobody is asked to watch for clusters of similar escalations, so a systemic fault looks like many small ones.
- **Authority is unclear.** No named role may pause or restrict the AI, so it keeps running while people discuss the problem.
- **Escalation stops at the front line.** There is no rule for when a manager, a director or an outside party must be told.

Incident management practice already has the missing pieces. The UK National Cyber Security Centre's guidance on [incident response processes](https://www.ncsc.gov.uk/collection/incident-management/cyber-incident-response-processes) recommends assessing each incident for severity and category, with higher severity escalating faster and further, and says the people escalated to must have the authority to make critical decisions, with deputies planned for. [Microsoft's Copilot Studio analytics documentation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-improve-agent-effectiveness) separates escalations that are system intended, such as a payment above a business-rule threshold, from system unintended ones, where the conversation failed repeatedly, and from those the user requested. That distinction is the starting point for seeing whether escalations reflect design or failure.

## Commercial impact

The commercial value at stake is risk, customer experience, resilience and management time.

Risk is the largest part. In a business handling regulated or sensitive goods, a serious case waiting in a routine queue can become a compliance, safety or financial problem within hours.

Customer experience suffers when a systemic fault reaches many customers before anyone connects the cases. Each customer receives an individual apology for a problem the business could have stopped once.

Resilience depends on being able to pause or restrict an AI workflow quickly and fall back to a manual route. Without that, the business keeps producing errors while it works out what is happening.

Management time is wasted in both directions: senior people are pulled into routine issues that should never reach them, and kept out of serious ones until it is too late.

## Common misidentification

The usual response is to tell the AI to escalate more often. That fills the queue faster without making it easier to tell serious cases from routine ones.

A second response is to escalate everything to a manager. That turns one person into a bottleneck and hides urgent cases among trivial ones.

A third is to treat escalation as a technical feature of the AI product. The levels, authorities and response times are business decisions that the product can carry out, but cannot make.

## Possibility

In a better state, each AI workflow has a short escalation design on one page. It lists the triggers that send a case to a person, each tagged as intended or unintended. It sets three or four severity levels with plain examples, a response time and a named role with a backup for each. It names who watches for clusters of similar escalations and when a cluster becomes an incident. It states who may pause or restrict the AI, and what the manual fallback is while it is paused. Google's site reliability guidance on [managing incidents](https://sre.google/sre-book/managing-incidents/) recommends clear criteria for declaring an incident and declaring early rather than late; the same thinking applies when a run of AI failures should become one incident instead of many tickets.

The Insight on [why AI agents need kill switches and boundaries](/insights/why-ai-agents-need-kill-switches-and-boundaries/) covers the technical side of pausing an agent safely.

## Intervention

Write the escalation design for one live AI workflow before adding new ones, then test it with a simulated incident. Running this as part of [managed digital operations](/services/managed-digital-operations/) keeps the levels and contacts current as people and systems change. Related reading sits under [AI and automation](/topics/ai-and-automation/).

## Practical next actions

1. **List the triggers.** Write down every reason the AI passes a case to a person, and mark each as intended by design or a sign of failure.
2. **Set severity levels.** Define three or four levels with concrete examples from your own business, such as safety, money, regulatory and routine.
3. **Give each level an owner and a clock.** Assign a role, a backup and a response time to each level, including out-of-hours cover for the highest.
4. **Name a pattern watcher.** Make someone responsible for checking escalations for clusters at fixed times each day.
5. **Decide who may pause the AI.** Name the role with authority to stop or restrict the workflow, and document the manual fallback.
6. **Rehearse once.** Run a short exercise in which the AI starts giving wrong answers, and check how long it takes to reach the person who can pause it.

## Common questions

### How is an escalation design different from a handoff?

A handoff moves one case to a person with the right context. An escalation design decides how serious cases are, who must act at each level and how quickly, and when the AI workflow itself should be paused.

### How many severity levels does a small business need?

Three or four is usually enough. Fewer levels with clear examples are used consistently, while long lists tend to be ignored under pressure.

### Who should be allowed to pause an AI workflow?

A named operational role with a backup, not only the person who built it. That role needs a documented manual fallback so that pausing the AI does not stop the work.

## Diagnostic questions

- Can you tell, from your escalation list, which cases are serious and which are routine?
- Do you know what share of escalations happen by design and what share are failures?
- Who would notice if ten customers hit the same AI error in one morning?
- Who may pause your AI workflow, and what happens to the work while it is paused?
- When did you last test whether an urgent case reaches the right person in time?

## Article summary

An AI workflow that sends every problem to the same queue has a route to people but no escalation design. Without severity levels, response times, decision authority and someone watching for patterns, serious cases wait behind routine ones and systemic faults are discovered late. A one-page design that separates intended from unintended escalations, sets levels and names who may pause the AI turns that queue into a working safety system. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can look at how your AI workflows escalate and how Mellorca may be able to help.
