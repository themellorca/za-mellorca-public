---
hub: patterns
record_id: PAT-313
slug: when-exceptions-bypass-the-workflow-and-become-the-workflow
title: When Exceptions Bypass the Workflow and Become the Workflow
description: The workflow board looks orderly, but stuck, urgent and unusual cases are sorted out by phone and chat. Once that is a third of the volume, the bypass is the real process.
lead: The workflow board looks orderly, but stuck, urgent and unusual cases are sorted out by phone and chat. Once that is a third of the volume, the bypass is the real process.
category: Approvals, Handoffs & Bottlenecks
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Approvals, Handoffs & Bottlenecks
pattern_family: Approvals, Handoffs & Bottlenecks
observable_condition: Cases in the workflow system skip stages or are updated in bulk afterwards, while stuck, urgent and unusual cases are handled by phone, email and chat outside the system.
primary_identification: Exception bypass: the workflow has no states, owners or escalation routes for recurring exceptions, so they leave the system and the hidden parallel process becomes the real workflow.
commercial_value_dimensions: Cycle time, customer response, audit and dispute risk, and return on workflow investment
sources:
  - Overview of process mining in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-overview
  - Escalation events - Camunda 8 Docs | https://docs.camunda.io/docs/components/modeler/bpmn/escalation-events/
related:
  - The Cost of Unclear Escalation Paths | /patterns/the-cost-of-unclear-escalation-paths/
  - The Pattern Behind Work That Gets Stuck Between Departments | /patterns/the-pattern-behind-work-that-gets-stuck-between-departments/
  - When “I Thought You Had It” Becomes an Operating Model | /patterns/when-i-thought-you-had-it-becomes-an-operating-model/
summary: The workflow board looks orderly, but stuck, urgent and unusual cases are sorted out by phone and chat. Once that is a third of the volume, the bypass is the real process.
layout: plain
---
## Observable condition

A freight forwarding and customs clearing agent in Durban introduced a workflow system two years ago. Every shipment is meant to move through defined stages: documents received, entry prepared, entry checked, submitted, released, delivered, invoiced. Managers can see the board, and on most days it looks orderly.

But on the floor the real work looks different. Shipments with a missing commercial invoice, a tariff query, a client on credit hold or an urgent release request are handled by phone and WhatsApp between the clerk, the supervisor and the client. The workflow record is updated afterwards, if at all, usually by moving the shipment straight from "documents received" to "released". When the operations manager pulled the numbers, more than a third of shipments had skipped at least one stage. Those were also the shipments with the most client complaints and the most write-offs.

## Realisation

The realisation is that the workflow the business designed only covers the straightforward cases. Anything unusual leaves the system and is handled in conversations, so the official workflow becomes a record of the easy work, while the work that consumes most time, carries most risk and drives most complaints happens somewhere nobody can see or measure. Once exceptions are a large share of volume, the bypass has effectively become the real workflow.

Event data makes this visible. Microsoft describes [process mining](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) as using event data from systems of record to show how processes are actually executed in practice, find bottlenecks and identify noncompliant processes. When work routinely jumps stages or reaches the end without passing through the middle, the gap between designed and actual flow shows up clearly.

**Realisation prompt:** take last month's completed cases and count how many passed through every stage in order. The rest went around the workflow.

## Identification

This is the pattern of exceptions bypassing the workflow. The visible symptoms are records that skip stages, cases updated in bulk after the fact, and supervisors who run their day from chat groups rather than the system. The common assumption is that staff are not disciplined about using the system. The structural cause is that the workflow has no designed path for the exceptions that occur every day, so leaving the system is the only way to get them resolved.

It is related to [when manual exceptions become the normal process](/patterns/when-manual-exceptions-become-the-normal-process/), which looks at recurring workarounds in general. This pattern is specifically about a workflow tool that is already in place: exceptions escape it, so the business loses the visibility it bought the tool to gain, and its data describes only the easy cases.

## Diagnosis

- **No status for "stuck".** The workflow has stages for progress but none for waiting on a client, a query or an approval, so stuck work cannot be represented.
- **No route for escalation.** When a case needs a supervisor or a different team, there is no way to hand it over inside the system, so it moves to a phone call.
- **Rigid sequence.** The workflow forces steps in a fixed order, so cases that need a step skipped or repeated have to leave the system.
- **Urgency handled by bypass.** Priority cases are fast-tracked by calling someone, not by flagging them, which teaches everyone that the system is for routine work only.
- **Measures based on the happy path.** Cycle-time and workload reports only reflect cases that followed the designed route, so management underestimates exception volume.

## Commercial impact

The commercial value at stake is cycle time, customer response and risk. Exceptions are where delays happen, so a workflow that cannot see them cannot help shorten them. The cases that most need attention are the ones management has least visibility of.

Customer response suffers because the status in the system is wrong for the cases customers ask about most. Staff must investigate through chat histories and memory to answer simple questions, and answers depend on who is on duty.

Risk rises. Decisions made by phone leave no record of who approved what, which matters for audit, client disputes and regulatory compliance. In regulated work such as customs clearing, the inability to show how an exception was handled can be costly.

Finally, the investment in the workflow system underdelivers. The business pays for a tool that describes the easy two-thirds of the work and misses the third that drives cost and complaints.

## Common misidentification

The first misreading is that staff need to be told to use the system properly. If the system has no way to represent the exception, compliance means doing the work badly, so people sensibly route around it.

The second is to add more mandatory fields and stages. This makes the system even less able to handle unusual cases and pushes more work outside it.

The third is to treat each exception as unique. Most exceptions fall into a handful of recurring types, which can be designed for.

## Possibility

The possibility is a workflow that expects exceptions and gives them a home. That means named exception states, such as waiting on client or query raised, clear escalation routes inside the system, and the ability to hand a case to a supervisor without losing its history. Workflow standards already treat this as normal design. In Camunda's documentation, [escalation events](https://docs.camunda.io/docs/components/modeler/bpmn/escalation-events/) are used to communicate to a higher level of the process, and unlike errors they are non-critical, so the work continues while the escalation is handled.

With exceptions inside the workflow, the business can see how many cases are stuck, why, for how long and with whom, and can start reducing the most common causes.

## Intervention

Start with the evidence. Count the cases that skipped stages or were updated in bulk, and talk to the people handling them to list the reasons they left the system.

Group the reasons into recurring exception types, typically missing information, client queries, approvals, credit holds and urgent requests. Rank them by volume and impact.

For each of the top types, add a status, an owner and an escalation route to the workflow, and make it as easy to flag an exception in the system as it is to send a message.

Report exception volume, age and cause alongside normal cycle time, and work on removing the most common causes upstream, for example by collecting required documents before a case is opened.

## Practical next actions

1. Count last month's cases that skipped stages or were updated in bulk at the end.
2. Interview the people handling those cases and record why each one left the system.
3. Group the reasons into five or six exception types and rank them by volume.
4. Add a status, owner and escalation route for the top three types inside the workflow.
5. Make flagging an urgent or stuck case in the system faster than calling someone.
6. Add exception count, age and cause to the weekly operations report.

## Common questions

### Why do staff handle exceptions outside the system?

Usually because the system offers no way to represent or route the exception. Leaving the system is the fastest way to get it resolved, so people do it even when they know it costs visibility.

### Will adding exception paths make the workflow too complicated?

Not if they are limited to the few recurring types that cover most cases. A handful of well-designed exception states is simpler than the hidden parallel process that exists today.

### How do we know if exceptions have become the workflow?

Measure the share of cases that follow the designed path end to end. If a large minority skip or jump stages, the bypass is carrying a significant part of the real work.

## Diagnostic questions

- What share of cases pass through every workflow stage in order?
- Where do supervisors manage stuck or urgent work today?
- Can the system show which cases are waiting, and on whom?
- Are approvals for exceptions recorded anywhere a client dispute could be checked?
- Do your cycle-time reports include the cases that left the system?

## Bottom line

A workflow that only handles the straightforward cases pushes every exception into phone calls and chat groups, and over time that bypass becomes the real way work gets done. The business loses visibility of exactly the cases that cost most. Design recurring exceptions into the workflow, with states, owners and escalation routes, and the system can finally show and improve the work that matters.

## Article summary

If cases routinely skip stages and urgent work runs through chat, exceptions have become the workflow. Giving them a designed path restores visibility, speed and control. Read more on [manual work and admin](/topics/manual-work-and-admin/), see how [order exceptions managed in email](/patterns/when-order-exceptions-are-managed-in-email/) create similar gaps, or learn how [business automation and AI workflows](/services/business-automation-ai-workflows/) build exception handling into the process. If this sounds familiar, [start a conversation](/contact/) about the work your workflow cannot currently see.
