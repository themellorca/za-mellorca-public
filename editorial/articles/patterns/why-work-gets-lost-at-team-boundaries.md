---
hub: patterns
record_id: PAT-315
slug: why-work-gets-lost-at-team-boundaries
title: Why Work Gets Lost at Team Boundaries
description: Each team runs its own list well, but nobody manages the gap between them. Orders vanish in transit, surface late as rework and leave customers without answers.
lead: Each team runs its own list well, but nobody manages the gap between them. Orders vanish in transit, surface late as rework and leave customers without answers.
category: Approvals, Handoffs & Bottlenecks
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Approvals, Handoffs & Bottlenecks
pattern_family: Approvals, Handoffs & Bottlenecks
observable_condition: Orders and requests go missing, duplicate or arrive outdated when they pass between teams, and nobody can say which team holds an item without asking around.
primary_identification: Team-shaped tracking: work is managed inside each team's list and handed over by message, so the boundary between teams has no owner, record or acknowledgement.
commercial_value_dimensions: Cycle time, rework cost, customer response and staff capacity
sources:
  - Committees Paper | https://www.melconway.com/Home/Committees_Paper.html
  - The Kanban Guide - May 2025 (latest) - Kanban Guides | https://kanbanguides.org/english/
related:
  - The Cost of Unclear Escalation Paths | /patterns/the-cost-of-unclear-escalation-paths/
  - When “I Thought You Had It” Becomes an Operating Model | /patterns/when-i-thought-you-had-it-becomes-an-operating-model/
  - When work sits waiting more than it moves | /patterns/when-work-sits-waiting-more-than-it-moves/
summary: Each team runs its own list well, but nobody manages the gap between them. Orders vanish in transit, surface late as rework and leave customers without answers.
layout: plain
---
## Observable condition

A kitchen and cabinetry manufacturer in Pretoria has three teams that touch every order. Sales measures and quotes in a CRM. The design office turns the quote into drawings in its own folder structure. The factory schedules production from a whiteboard and a spreadsheet. Each team is well run. Each team can tell you exactly what is on its own list.

What none of them can tell you is where a particular customer's order is once it has left their hands. A revised drawing emailed back to sales sits in a salesperson's inbox for a week because it looked like a duplicate. A design change agreed on site never reaches the factory, which builds the original. A customer's order is "with design" according to sales and "not received" according to design. Nobody is negligent. The work simply falls into the space between three well-managed lists.

## Realisation

The realisation is that most businesses manage work inside teams and assume it will look after itself between them. Each team has a list, a lead and a routine. The boundary between teams has none of those. It is not anybody's list, so nobody checks it, and an item in transit is invisible to both sides.

This is not a new observation. In 1968 the computer scientist Melvin Conway argued in [How Do Committees Invent?](https://www.melconway.com/Home/Committees_Paper.html) that organisations produce designs that copy their own communication structure. Operational processes follow the same rule. When the business is organised into teams that communicate by occasional email, the process acquires gaps in exactly those places, and work leaks out through them.

**Realisation prompt:** pick ten recent orders and, for each one, find the moments it moved from one team to another. Note how many of those moves left a record either team could see.

## Identification

This is a pattern of work lost at team boundaries. The visible symptom is items that go missing, duplicate or arrive in an outdated form when they move between teams, discovered only when a customer asks or a delivery goes wrong. The common assumption is that a particular person dropped the ball. The structural cause is that work is tracked inside team tools and team routines, and the handover between them is a message rather than a managed step.

It is related to [work that gets stuck between departments](/patterns/the-pattern-behind-work-that-gets-stuck-between-departments/), which is about items that wait at a handover. Lost work is the more damaging cousin: items that do not wait at the boundary because, as far as the systems are concerned, they have stopped existing.

## Diagnosis

- **Team-shaped tracking.** Each team has its own tool or list, and an item only exists in a list while that team holds it.
- **Handover by message.** Work crosses a boundary as an email, chat message or phone call, which can be missed, misread or overtaken by a later message.
- **No shared definition of the item.** Sales talks about quotes, design about drawings and the factory about jobs, so nobody can easily match one to the other.
- **No acknowledgement.** The sending team considers the work handed over when it is sent; the receiving team considers it received when somebody notices it.
- **No end-to-end measure.** Each team measures its own turnaround, but no one measures how long the customer's order takes from start to finish.

## Commercial impact

The commercial value at stake is cycle time, rework and customer response. Lost items are usually found late, when a customer chases or a delivery is wrong, and by then the cost of recovery is high: remanufacture, a second installation visit, a discount to keep the client.

Capacity is drained by searching. Staff in every team spend time asking the others whether they have something, and managers spend meetings reconciling one team's list against another's.

Customer response suffers because no one can give a confident answer to the simplest question: where is my order? Each team can speak only for its own part, so the customer receives three partial answers or none.

## Common misidentification

The first misreading is that the teams do not get on. Friction between teams is usually a result of lost work, not its cause. Each side experiences the other as unreliable because neither can see the boundary.

The second is to reorganise the teams. Moving the boundary does not remove it; it creates a new gap in a new place unless the handover itself is designed.

The third is to ask everyone to copy everyone else on every email. That increases volume without creating a record anyone can check, and important handovers become harder to spot among the noise.

## Possibility

The possibility is to manage the work item from start to finish rather than managing each team's share of it. One record follows the customer's order through every team, its current owner and stage are visible to all, and a handover is a change of state that the receiving team must accept.

The [Kanban Guide](https://kanbanguides.org/english/) is useful here even for businesses that never use the word kanban. It asks teams to define explicitly where work starts and finishes within a workflow and to manage items actively, including keeping them from ageing unnecessarily. It also defines work item age, the time since an item started, as a core measure. Applying those ideas across team boundaries, instead of within one team, is what makes lost work visible: an order whose age keeps growing while no team claims it is a lost order.

## Intervention

Choose the flow where lost work costs the most, typically from sale to delivery. Agree one identifier that every team uses for the item, such as an order number, and put it on every drawing, job card and message.

Map every boundary the item crosses. For each, define what must be handed over, who receives it and how they confirm receipt. Replace the email handover with a status change in a shared record, even if that record is a simple shared board to begin with.

Give the end-to-end flow an owner who reviews items that have not moved within an agreed time, regardless of which team holds them. Track the age of open orders from first contact, not just each team's turnaround.

Once the handovers are stable and agreed, connect the systems so that a change in one, such as an approved revision, updates the others automatically.

## Practical next actions

1. Trace ten recent orders across teams and count the handovers that left no shared record.
2. Agree a single identifier for each order and use it in every team's documents and messages.
3. Define what must be handed over at each boundary and require the receiving team to confirm it.
4. Create one shared view showing every open order, its current team and how long it has been open.
5. Name an owner for the end-to-end flow who reviews items that have stopped moving.
6. Connect the team systems only after the handovers themselves are clear and agreed.

## Common questions

### Do we need one system for all teams to fix this?

Not necessarily. Teams can keep their own tools if one shared record tracks the item across them and each handover updates it. Integration helps later, but the shared record and agreed handovers come first.

### Who should own work that crosses teams?

Each team owns its step, but someone should own the flow as a whole. In a smaller business that is often the operations manager, who reviews items that have stalled or disappeared between steps.

### How do we know if work is being lost rather than delayed?

Delayed work is on someone's list and late. Lost work is on nobody's list. If tracing an order requires asking several teams whether they have it, it has been lost, even if it is eventually found.

## Diagnostic questions

- Can anyone see every open order and which team holds it right now?
- How do teams know that something sent to them has arrived?
- Do sales, design and production use the same reference for the same order?
- How often are errors discovered by the customer rather than by your own teams?
- Does anyone measure how long orders take from first contact to delivery?

## Bottom line

Work gets lost at team boundaries because businesses manage work inside teams and leave the gaps between them unmanaged. The result is rework, slow answers and frustrated customers. Track the item end to end, make every handover an accepted change of state and give the whole flow an owner, and the gaps close.

## Article summary

If orders disappear between well-run teams and nobody can say where they are, the problem is the boundary, not the people. Designing the handover protects cycle time and customer trust. Read more on [integration and disconnected systems](/topics/integration-and-disconnected-systems/), see how teams can each do well while the result suffers in [when every department optimises its part but the whole process gets worse](/patterns/when-every-department-optimizes-its-part-but-the-whole-process-gets-worse/), or see how our [business automation](/services/business-automation/) work connects team handovers into one flow. If this sounds familiar, [start a conversation](/contact/) about where your work goes missing.
