---
hub: insights
record_id: INS-290
slug: how-to-prevent-customer-commitments-from-disappearing-after-the-sale
title: How to Prevent Customer Commitments From Disappearing After the Sale
description: Promises made during selling often vanish once the deal closes. How to record commitments as structured items, give each one an owner and check them at delivery.
lead: Promises made during selling often vanish once the deal closes. How to record commitments as structured items, give each one an owner and check them at delivery.
category: Customer Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Customer Operations
sources:
  - Consumer Protection Act 68 of 2008 - South African Government | https://www.gov.za/documents/consumer-protection-act
  - Consumer Protection Act, 2008 (Act No. 68 of 2008) - 54. Consumer's rights to demand quality service - Acts Online | https://www.acts.co.za/consumer-protection/54_consumer_s_rights_to_demand_quality_service
  - Optimize Sales Processes with Path in Salesforce | https://trailhead.salesforce.com/content/learn/modules/sales_admin_optimize_salesforce_for_selling/sales_admin_optimize_for_selling_unit_1
related:
  - How to Find Where Customers Drop Out of an Onboarding Process | /insights/how-to-find-where-customers-drop-out-of-an-onboarding-process/
  - What a Well-Engineered Customer Onboarding System Looks Like | /insights/what-a-well-engineered-customer-onboarding-system-looks-like/
  - How to Automate Customer Onboarding Without Making It Impersonal | /insights/how-to-automate-client-onboarding-and-keep-the-human-touch/
summary: Promises made during selling often vanish once the deal closes. How to record commitments as structured items, give each one an owner and check them at delivery.
layout: plain
---
Ask a delivery team where their worst customer conversations come from and the answer is often the same: a promise they never knew about. The salesperson agreed to deliver before month-end, to waive the installation fee, to train three extra users, or to send weekly progress reports. The customer remembers every word. The people doing the work were never told.

Nobody intended to mislead anyone. The commitment lived in an email thread, a call, a WhatsApp message or the salesperson's head, and none of those places are where delivery teams look. When the deal closed, the record that moved across to operations carried the price and the product, but not the promises that made the customer say yes.

## Why commitments get lost

Commitments disappear for predictable reasons, and most of them are design problems rather than discipline problems.

- **They are captured as free text, if at all.** A note saying "client wants it quickly, agreed extra training" cannot be tracked, assigned or checked off. It is read once, if someone happens to open it.
- **The handover carries the order, not the agreement.** Quotes and invoices record what is billed. Many promises are not billed items: a delivery date, a named contact, a reporting rhythm, a concession on terms.
- **Sales and delivery use different systems.** If commitments sit in the CRM and work is planned in a job-management tool or a spreadsheet, the gap between them is where promises fall. Our article on [what information must move with the work](/insights/what-information-must-move-with-the-work/) covers this wider problem.
- **Nobody owns the promise after closing.** The salesperson has moved on to the next deal. The delivery lead never agreed to it. Until someone explicitly accepts it, a commitment belongs to no one.

## Why it matters more than it seems

A missed commitment costs more than one unhappy customer. It forces rework, discounts and escalations, and it teaches customers to distrust everything your team says afterwards. In South Africa there is a legal dimension too. Section 54 of the [Consumer Protection Act](https://www.gov.za/documents/consumer-protection-act) gives consumers a right to the timely performance of services and to timely notice of any unavoidable delay, judged against the circumstances and any criteria the parties agreed. The [text of section 54](https://www.acts.co.za/consumer-protection/54_consumer_s_rights_to_demand_quality_service) explicitly takes into account "any specific criteria or conditions agreed" between supplier and consumer. Whether the Act applies to a particular customer is a question for your legal adviser, but the operational lesson is plain: what was agreed shapes what you are measured against, so you need to know what was agreed.

## Turn promises into structured records

The core fix is to stop treating commitments as conversation and start treating them as data. Each commitment should be its own item with a small number of fields:

- **What was promised**, written as something checkable: "Go-live by 28 February", not "quick turnaround".
- **Type**: date, scope, price or terms, service level, communication, or people.
- **Who made it and when**, with a link to the email, call note or document where it was agreed.
- **Who owns delivering it** after the sale.
- **Status**: proposed, accepted by delivery, met, missed or renegotiated.

A short pick-list of commitment types matters more than it looks. It lets you report on patterns, such as how many deals include non-standard delivery dates, and it prompts salespeople to think about categories they might forget.

## Make capture part of closing the deal

Commitments are easiest to capture at the moment they are made and hardest to reconstruct afterwards. Most CRMs let you require fields before a deal moves stage. Salesforce, for example, describes in its [Path guidance](https://trailhead.salesforce.com/content/learn/modules/sales_admin_optimize_salesforce_for_selling/sales_admin_optimize_for_selling_unit_1) how admins can set key fields for each stage and show reps guidance about what to complete before moving on. Similar controls exist in most mainstream platforms.

Use them carefully. A single required question at the final stage, "Have you recorded every non-standard commitment made to this customer?", with a list beneath it, is more effective than a long mandatory form that people fill with "n/a" to get past. Pair it with a simple rule: if it is not in the commitment list, delivery is not bound by it, and the salesperson owns the conversation with the customer.

## Require delivery to accept, not just receive

A commitment that has been handed over but not accepted is still at risk. Build an explicit acceptance step into the handoff: the delivery lead reviews each commitment and marks it accepted, or flags it as not achievable within a set time, such as two working days. Flagged commitments go back to sales and, where needed, to the customer before work starts. This is uncomfortable for a week and saves months of friction. Our guide on [stopping sales-to-delivery handoffs from breaking](/insights/how-to-stop-sales-to-delivery-handoffs-from-breaking/) covers the wider handover design.

## Keep commitments visible during delivery

Accepted commitments should appear where the work is planned, not only on the sales record. If delivery runs in a project tool, the commitments should flow into it as tasks or milestones with due dates. If several systems are involved, an integration or a simple automated copy is worth the effort, because a promise that requires someone to open a different system to find it will eventually be missed. The [sales and customer operations topic page](/topics/sales-and-customer-operations/) collects related guidance on keeping customer context intact across teams.

Set a check before each delivery milestone: which commitments fall due before the next milestone, and are any at risk? When a commitment will be missed, the system should prompt the owner to tell the customer early, with a revised date. Telling the customer late is what turns a delay into a complaint.

## A hypothetical example

Consider a hypothetical Johannesburg office-fitting company that sells partitioning and furniture to small businesses. Its salespeople routinely agreed to after-hours installation to avoid disrupting clients, but the installation team scheduled everything during working hours because the job card never said otherwise. Every month, two or three installations were rebooked at short notice and overtime was paid. The company added a "commitments" section to the closing stage of its CRM, with a pick-list including "after-hours work", and made the installation manager accept each item before scheduling. After-hours requests now appear on the job card and the schedule. Rebookings for that reason stopped, and the sales team began quoting the overtime cost up front instead of absorbing it.

## Measure whether promises survive

Track a few simple numbers each month: the share of closed deals with recorded commitments, the share accepted by delivery without changes, and the share met as agreed. A falling acceptance rate tells you sales is promising things operations cannot deliver. A low capture rate on deals that later generate complaints tells you commitments are still being made off the record. Our article on [what should trigger after a customer says yes](/insights/what-should-trigger-after-a-customer-says-yes/) describes the other events that should start automatically at closing.

If your sales and delivery systems are not connected, fixing this may need integration work as well as process change. Our [systems implementation and integration service](/services/systems-implementation-integration/) covers connecting the CRM to the tools where work is planned.

## Practical next actions

1. Review the last ten complaints or escalations and note how many involved a promise the delivery team did not know about.
2. Define a short pick-list of commitment types and add a structured commitments section to the deal record.
3. Add one required check at the closing stage asking whether every non-standard commitment has been recorded.
4. Introduce a delivery acceptance step with a fixed response time, and route rejected commitments back to sales.
5. Make accepted commitments appear as tasks or milestones in the system where delivery work is planned.
6. Report monthly on capture, acceptance and fulfilment rates, and discuss the gaps with both teams.

## Common questions

### Will this slow down our sales team?

It adds a few minutes per deal at closing, mostly for non-standard deals. That time is usually far less than the time later spent on escalations, rework and renegotiation when a promise is missed.

### What if a salesperson made a promise verbally and did not record it?

Treat it as a process gap, not only a personal failure: record it as soon as it surfaces, ask delivery to accept or reject it, and tell the customer quickly if it cannot be met. Repeated cases show where the capture step needs to be clearer.

### Do small businesses really need a formal commitment list?

The format can be simple, even a few fields on the deal record. What matters is that promises are written somewhere the delivery team looks, with a named owner, rather than held in one person's memory.
