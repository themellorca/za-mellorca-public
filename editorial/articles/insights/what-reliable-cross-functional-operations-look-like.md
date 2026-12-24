---
hub: insights
record_id: INS-325
slug: what-reliable-cross-functional-operations-look-like
title: What Reliable Cross-Functional Operations Look Like
description: When sales, operations, finance and support work reliably together, certain things are true every week. Seven observable signs, how to test your business against them and where to start if several are missing.
lead: When sales, operations, finance and support work reliably together, certain things are true every week. Seven observable signs, how to test your business against them and where to start if several are missing.
category: Process Improvement
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Process Improvement
sources:
  - Google SRE - Defining slo: service level objective meaning | https://sre.google/sre-book/service-level-objectives/
  - OPS02-BP06 Responsibilities between teams are predefined or negotiated - Operational Excellence Pillar | https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ops_model_def_neg_team_agreements.html
  - Key concepts and practices for applying a Team Topologies approach to team-of-teams org design — Team Topologies - Organizing for fast flow | https://teamtopologies.com/key-concepts
related:
  - What a Business Looks Like After Avoidable Manual Work Is Removed | /insights/what-a-business-looks-like-after-avoidable-manual-work-is-removed/
  - How to Find Steps That Exist Only Because the System Is Bad | /insights/how-to-find-steps-that-exist-only-because-the-system-is-bad/
  - How to Reduce Spreadsheet-Based Reconciliation | /insights/how-to-reduce-spreadsheet-based-reconciliation/
summary: When sales, operations, finance and support work reliably together, certain things are true every week. Seven observable signs, how to test your business against them and where to start if several are missing.
layout: plain
---
Reliable cross-functional operations look ordinary from the inside: customer work moves from sales to delivery to billing without being chased, each team knows what it can expect from the others, problems surface early and are settled quickly, and leaders can see the state of the whole flow without calling a meeting. Reliability here does not mean nothing goes wrong. It means that when something does go wrong between teams, it is noticed, owned and fixed in a predictable way.

Many businesses have strong departments and weak joins. The sales team hits its targets, the workshop does good work and the accounts team is meticulous, yet customers still experience delays, repeated questions and invoices that do not match what was agreed. The individual parts are reliable. The operation as a whole is not. The seven signs below describe what changes when the whole becomes reliable too.

## 1. There is one measured promise for each customer outcome

Reliable operations agree on a small number of targets that describe what the customer experiences end to end, such as "orders confirmed by noon are delivered within three working days" or "support requests are resolved within two working days". Every team involved works to the same target, not to its own internal measure.

Google's site reliability engineering book describes this discipline in its chapter on [service level objectives](https://sre.google/sre-book/service-level-objectives/). An objective is a target value for a carefully defined measure of the service. The book advises keeping the number of objectives small, choosing only enough to cover what matters, and setting an internal target tighter than the one you publish so problems can be fixed before customers notice. It also notes that a published objective sets users' expectations. A business that tells customers "three working days" and measures it across all teams has a shared definition of success that no single department can claim alone.

## 2. Each team knows what it can expect from the others

In reliable operations, the question "how long will finance take to approve this credit application?" has a known answer. The AWS Well-Architected guidance on [agreements between teams](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ops_model_def_neg_team_agreements.html) recommends documented working or support agreements, including response expectations, and documented communication channels between teams. Its warning examples will be familiar: two teams working on the same production problem independently and prolonging it, and a request stuck in another team's backlog because no response time was ever agreed.

These agreements do not need to be formal contracts. A shared page listing what each team provides to the others, how to ask and how quickly to expect a response is enough for most small businesses.

## 3. Work has one owner from start to finish

Each step may belong to a different team, but each customer order, project or case has one named person who is accountable for the whole outcome and who notices when it stalls. Without that, everyone owns their step and nobody owns the customer. Our article on [stopping sales-to-delivery handoffs from breaking](/insights/how-to-stop-sales-to-delivery-handoffs-from-breaking/) looks closely at the most common place this fails.

## 4. Everyone sees the same state of the work

When teams work from separate spreadsheets and inboxes, every cross-team question becomes a phone call. Reliable operations run on a shared record, whether a CRM, job system or ERP, where the status of each piece of work is current and visible to every team that touches it. The result is fewer status meetings, because the status is already known. Our guide to [reducing status meetings with better systems](/insights/how-to-reduce-status-meetings-with-better-systems/) covers how to get there.

## 5. Teams interact in deliberate ways

Team Topologies distinguishes three [ways teams interact](https://teamtopologies.com/key-concepts): close, time-boxed collaboration to discover something new; one team providing a service that another consumes with minimal interaction; and facilitating, where one team helps another overcome obstacles for a period. It describes collaboration as high bandwidth but high cost.

In reliable operations, most day-to-day work between teams is of the second kind: operations requests a credit check and finance returns an answer, with little discussion needed. Close collaboration is saved for new products, unusual customers and fixing recurring problems. Where every order requires a conversation between two departments, the operation is spending collaboration effort on routine work.

## 6. No team is overloaded by everyone else's requests

Team Topologies also stresses that team capacity is limited and that overloaded teams make poor decisions and move slowly. Cross-functional reliability often breaks at one bottleneck team, commonly finance, IT or a single technical specialist, that every other team depends on. Reliable operations watch for this and respond by simplifying requests, automating routine ones, or giving the bottleneck team more capacity, rather than simply asking it to try harder.

## 7. Problems between teams are reviewed, not just resolved

When a cross-team failure happens, someone fixes the immediate case. In reliable operations, someone also asks why the gap existed and changes the agreement, the system or the process so it does not recur. A short monthly review of cross-team failures, attended by the managers of the teams involved, is usually enough to drive this.

## A quick self-assessment

Score each statement as true, partly true or false for your business:

- We have a small number of end-to-end customer targets, and we measure them.
- Each team can say how quickly it can expect a response from the teams it depends on.
- Every order, project or case has one named owner for the whole outcome.
- Teams can see the current status of shared work without asking.
- Routine requests between teams need no meeting or phone call.
- No single team is the bottleneck for most cross-team work.
- We review cross-team failures monthly and change something as a result.

Most businesses that try this find two or three clear gaps. Start with the gap closest to the customer, usually the first or third statement, because it improves the others as a side effect.

## A hypothetical example

Consider a hypothetical Durban industrial supplies distributor with separate sales, warehouse and accounts teams. Customers complain about late deliveries, yet each team reports it is on target. The managers agree one measure, orders delivered within the promised date, and find that roughly one in four orders misses it. Tracing the late orders shows most waiting for a credit approval that nobody had agreed a turnaround for. A one-line agreement on credit decision times and a shared queue showing waiting orders do more for delivery than any change inside the warehouse.

For more on planning systems around how the business works as a whole, see our [systems strategy and growth topic](/topics/systems-strategy-and-growth/). If you want ongoing help running and improving the systems that connect your teams, our [digital operations service](/services/digital-operations/) is a good place to start.

## Practical next actions

1. Score your business against the seven statements in the self-assessment with the managers of each team.
2. Agree one or two end-to-end customer targets and start measuring them across all teams.
3. Write a shared page listing what each team provides to the others, how to ask and the expected response time.
4. Name a single owner for each order, project or case who is accountable for the whole outcome.
5. Identify any bottleneck team and decide whether to simplify, automate or resource its incoming requests.
6. Start a monthly review of cross-team failures and record one change made after each.

## Common questions

### Do we need formal service level agreements between departments?

Usually not. A short, agreed statement of what each team provides, how to request it and how fast to expect a response gives most of the benefit. Formal agreements with consequences make more sense with external suppliers than between internal teams.

### Who should own the end-to-end customer target?

Someone with authority across the teams involved, often the owner or operations director in a smaller business. Each team still owns its own steps, but one person must answer for the target as a whole.

### What is the first sign that cross-functional operations are improving?

Less chasing. When people stop phoning other departments to ask where something is, it usually means status is visible and expectations are clear, and the end-to-end measures tend to improve soon after.
