---
hub: patterns
record_id: PAT-325
slug: how-to-recognise-a-workflow-that-needs-orchestration
title: How to Recognise a Workflow That Needs Orchestration
description: Multi-step processes that span several systems, wait on external events and branch on exceptions often still rely on one coordinator. These signs show when task automation is not enough.
lead: Multi-step processes that span several systems, wait on external events and branch on exceptions often still rely on one coordinator. These signs show when task automation is not enough.
category: Approvals, Handoffs & Bottlenecks
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Approvals, Handoffs & Bottlenecks
pattern_family: Approvals, Handoffs & Bottlenecks
observable_condition: A multi-step process has several automated parts but still depends on one or two coordinators to sequence steps, chase outstanding items and rescue failures.
primary_identification: Missing orchestration: nothing owns the state of the whole workflow, so sequencing, parallel steps, waits, retries and escalations stay manual.
commercial_value_dimensions: Cycle time, coordinator capacity, execution reliability and growth without proportional hiring
sources:
  - What is Step Functions? - AWS Step Functions | https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html
  - What is Azure Logic Apps? - Azure Logic Apps | https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview
related:
  - When Bottlenecks Move After You Automate One Step | /patterns/when-bottlenecks-move-after-you-automate-one-step/
  - Why Approval Chains Often Outlive Their Original Purpose | /patterns/why-approval-chains-outlive-their-original-purpose/
  - Why Teams Keep Follow-Up Reminders in Their Personal Calendars | /patterns/why-teams-keep-follow-up-reminders-in-personal-calendars/
summary: Multi-step processes that span several systems, wait on external events and branch on exceptions often still rely on one coordinator. These signs show when task automation is not enough.
layout: plain
---
## Observable condition

A temporary staffing company in Cape Town places warehouse, hospitality and events workers with about sixty client businesses. Filling a client request looks simple from the outside, but behind it sit a dozen moving parts: matching candidates, confirming availability, running background and qualification checks, arranging medicals for some roles, issuing contracts, setting workers up on payroll, booking site inductions and finally collecting timesheets.

Over the years the company has automated pieces of this. The recruitment system sends availability SMSes. An e-signature tool handles contracts. A script loads new workers into payroll. Yet a placement still depends on two senior coordinators who know the order things must happen in, which checks can run at the same time, what to do when a medical is delayed, and when a client must be told that a start date is at risk. When either of them is off sick, placements slip.

## Realisation

The realisation is that automating tasks is different from coordinating them. Each tool does its job, but nothing manages the whole sequence: what has happened, what is still outstanding, what should run in parallel, what to do when a step fails and who needs to decide when an exception arises. That coordinating role, called orchestration, is being performed by people.

Workflow platforms describe this role explicitly. Amazon's documentation for [AWS Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html) describes workflows that orchestrate a series of steps in order, choose paths based on data, retry or catch failed tasks, process steps in parallel and include human approval steps, with execution history that shows the state of each step. Those are exactly the things the coordinators carry in their heads.

**Realisation prompt:** ask the person who keeps a complex process running what they would need to write down for someone else to run it for a month. If the answer is long, the process needs orchestration.

## Identification

This is the pattern of a workflow that has outgrown task automation and needs orchestration. The visible symptom is a process with several automated or semi-automated parts that still depends on one or two people to sequence, monitor and rescue it. The common assumption is that more automation of individual tasks will finish the job. The structural cause is that nobody and nothing owns the state of the whole process, so coordination, exception handling and timing remain manual.

The same need often appears in sales, as described in [signs your sales process needs orchestration, not more tools](/patterns/signs-your-sales-process-needs-orchestration-not-more-tools/). The recognition test below applies to any process: operations, finance, onboarding, compliance or service delivery.

## Diagnosis

A workflow usually needs orchestration when several of these are true:

- **It spans several systems.** Work moves between three or more tools, and each handover is triggered by a person.
- **It runs for days or weeks.** Steps wait for external events such as documents, checks or signatures, so someone must track what is outstanding.
- **It has branches.** The path depends on the type of customer, role, value or risk, and people decide which path applies.
- **Some steps can run in parallel.** Checks or tasks that could happen at the same time are done one after another because nobody coordinates them.
- **Failures need handling.** When a step fails or is late, someone has to notice, retry, take an alternative route or inform the customer.
- **People make decisions within it.** Approvals or judgement calls sit in the middle of the flow and the process must wait for them.
- **Status is hard to answer.** Nobody can say exactly where a given case is without asking the coordinator.

## Commercial impact

The commercial value at stake is cycle time, capacity and execution reliability. In staffing, each day lost between a client request and a worker on site is a day of unbilled placement and a risk that the client goes to a competitor. In other industries, the same delays slow onboarding, deliveries or project starts.

Capacity is capped by the coordinators. The business can only run as many cases as its most experienced people can keep track of, so growth means hiring more coordinators rather than handling more volume with the same team.

Reliability depends on memory. Steps are missed, compliance checks are occasionally skipped under pressure, and customers are told about delays late. Each of these carries cost, and in regulated activities, legal exposure.

## Common misidentification

The first misreading is that the business needs one more tool. Another task-level tool adds another system to coordinate, not coordination.

The second is to document the process thoroughly and expect people to follow it. Documentation helps, but a person still has to remember the state of every open case.

The third is to assume orchestration means a large, expensive platform. Many businesses can orchestrate a process using workflow features in systems they already own, provided the process is designed first.

## Possibility

The possibility is to give the process a single coordinating layer that knows the state of every case, triggers each step at the right time, runs independent steps in parallel, waits for external events and approvals, handles failures and escalates exceptions to the right person. People still make the decisions that need judgement; the orchestration handles the sequencing and tracking.

The tools for this are widely available. Microsoft describes [Azure Logic Apps](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview) as a platform for orchestrating business process workflows across multiple systems, with prebuilt connectors to cloud and on-premises applications, conditions and switches that route work, and an example that sends high-value orders for manual review before continuing. Similar capabilities exist in many CRM, ERP and low-code platforms. The choice of tool matters less than designing the flow, its states and its exception paths.

## Intervention

Choose one high-value, multi-step process. Sit with the people who coordinate it and write down every step, the system involved, what triggers it, what it waits for, what can run in parallel and what happens when it fails or runs late.

Define the states a case can be in and the events that move it between them. Identify the decisions that need a person and the rules that do not. Agree time limits and escalation for each wait.

Build the orchestration in stages, starting with tracking state and triggering the next step, then adding parallel steps, retries and escalations. Keep a clear view of every open case for the team and managers.

Measure cycle time, cases per coordinator and missed steps before and after. Use the results to decide which process to orchestrate next.

## Practical next actions

1. List your processes that span three or more systems and run for more than a day.
2. For the most valuable one, map steps, triggers, waits, branches and failure handling with the people who coordinate it.
3. Define the possible states of a case and what moves it from one state to the next.
4. Separate decisions that need human judgement from rules that can be applied automatically.
5. Check which orchestration features your existing systems already provide before buying anything new.
6. Pilot orchestration on that process and measure cycle time and cases handled per coordinator.

## Common questions

### What is the difference between automation and orchestration?

Automation makes an individual task happen without a person. Orchestration coordinates many tasks, people and systems in the right order, tracks where each case is and handles exceptions.

### Does orchestration remove the need for coordinators?

It changes their role. Instead of tracking every case, they handle the exceptions and decisions the workflow escalates, which lets the same team manage more volume.

### Is orchestration only for large companies?

No. Smaller businesses often benefit most, because a handful of key people carry the coordination load, and many affordable platforms now include workflow orchestration features.

## Diagnostic questions

- Which of your processes depends on one or two people to keep it moving in the right order?
- How many systems does that process touch, and who triggers each handover?
- What happens today when a step in that process fails or runs late?
- Could anyone else tell a customer exactly where their case is right now?
- Which steps in the process could safely run at the same time but currently do not?

## Bottom line

When a process spans several systems, runs over days, branches and needs exceptions handled, automating tasks is not enough. It needs orchestration, so the coordination your best people perform from memory becomes part of the workflow itself.

## Article summary

If a multi-step process still depends on a few people to sequence and rescue it, it has outgrown task automation. Orchestrating the flow shortens cycle times, lifts capacity and makes execution reliable. Read more on [integration and disconnected systems](/topics/integration-and-disconnected-systems/), or see how our [business automation and AI workflows](/services/business-automation-ai-workflows/) service designs and builds orchestrated processes. If this sounds familiar, [start a conversation](/contact/) about the process your team coordinates by hand.
