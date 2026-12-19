---
hub: patterns
record_id: PAT-165
slug: when-finance-cannot-see-the-event-that-triggers-billing
title: When Finance Cannot See the Operational Event That Triggers Billing
description: Finance is responsible for billing correctly, yet the moment that makes a charge due happens in a workshop, on a site or in a system finance never sees. What that blind spot does, and how to close it.
lead: Finance is responsible for billing correctly, yet the moment that makes a charge due happens in a workshop, on a site or in a system finance never sees. What that blind spot does, and how to close it.
category: Finance, Billing & Cash Flow
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Finance, Billing & Cash Flow
pattern_family: Finance, Billing & Cash Flow
observable_condition: Finance learns that a delivery, job completion, milestone, call-out or variation has happened only when someone remembers to tell them, sends a report, or a customer queries the account.
primary_identification: Invisible billing triggers: the events that create a right to invoice are recorded in operational tools or not at all, and no defined signal carries them to finance.
commercial_value_dimensions: Revenue completeness, cash conversion, billing accuracy, finance capacity and revenue recognition confidence
sources:
  - IFRS - IFRS 15 Revenue from Contracts with Customers | https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/
  - Record usage for billing | https://docs.stripe.com/billing/subscriptions/usage-based/recording-usage
related:
  - When cash collection depends on someone remembering to follow up | /patterns/when-cash-collection-depends-on-someone-remembering-to-follow-up/
  - When finance teams become data clean-up teams | /patterns/when-finance-teams-become-data-clean-up-teams/
  - Why Expense Processing Creates So Much Unnecessary Admin | /patterns/why-expense-processing-creates-unnecessary-administrative-load/
summary: Finance is responsible for billing correctly, yet the moment that makes a charge due happens in a workshop, on a site or in a system finance never sees. What that blind spot does, and how to close it.
layout: plain
---
## Observable condition

A Durban industrial maintenance company bills customers in several ways. Planned maintenance is a fixed monthly fee. Breakdown call-outs are billed per visit plus parts. Larger repairs are quoted and billed on completion, and some contracts include extra charges when a technician works after hours.

Each of these charges is triggered by something that happens in the field: a technician arrives, a part is fitted, a repair is signed off, an overtime hour is worked. Finance sees none of it directly. The finance team learns about call-outs from a weekly spreadsheet sent by the operations coordinator, about completed repairs when a job card arrives in the office, and about after-hours work when a technician remembers to mention it.

Every month end the financial manager asks the same question in the operations group chat: "Is there anything else we need to bill?" The answers are never complete.

## Realisation

The realisation is that finance is being asked to bill for events it cannot observe. The invoice is the end of a chain that starts with an operational event. If that event is not captured in a form finance can see and trust, the invoice depends on someone passing on the news, and the business is relying on memory to collect its revenue.

This is more than an admin issue. The accounting standard for revenue makes the link explicit. The [IFRS Foundation's summary of IFRS 15](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/) describes recognising revenue when each performance obligation in a contract is satisfied, that is, when the customer obtains control of the promised good or service. The operational event is therefore the thing that matters for both the invoice and the accounts.

**Realisation prompt:** list every type of event that makes a customer charge due in your business. For each one, how does finance find out that it has happened?

## Identification

This is a pattern of invisible billing triggers. The visible symptom is missed or late charges, month-end chasing and invoices queried by customers. The common assumption is that operations staff need to be more disciplined about passing on information. The structural cause is that the events that create a right to invoice have never been defined as data, and no system or routine carries them from where they happen to where billing is done.

It is related to [when revenue is earned but billing still waits](/patterns/when-revenue-is-earned-but-billing-still-waits/), which focuses on the delay between completing work and invoicing it, and to [why wrong invoices are usually an operations problem](/patterns/why-wrong-invoices-are-usually-an-operations-problem-not-a-billing-one/), which looks at accuracy. This pattern sits before both: finance cannot bill promptly or correctly for an event it does not know about.

## Diagnosis

- **Billable events are not defined.** The business knows its prices but has never listed, for each contract type, the specific events that create a charge.
- **Events are recorded in operational tools only.** Job cards, delivery notes, timesheets and site logs capture what happened, but in formats and places finance does not use.
- **Some events are not recorded at all.** After-hours work, extra visits and small variations are agreed verbally on site and exist only in someone's memory.
- **Contract terms live in documents.** Which events are billable for which customer is written in contracts and quotes, not in the billing setup. The Discovery note on [contract terms that never make it into the billing rules](/discovery/when-contract-terms-never-make-it-into-the-billing-rules/) explores this gap.
- **The signal is a batch report.** Information reaches finance weekly or monthly in a spreadsheet, so events are already old and easy to miss.
- **Nobody owns completeness.** Operations owns the work and finance owns the invoice, but nobody is responsible for confirming that every billable event became a charge.

## Commercial impact

The commercial value at stake is revenue completeness, cash conversion and billing accuracy.

Revenue leaks when a billable event is never passed on. A call-out that does not reach finance is simply not invoiced, and it is rare for a customer to point this out. Because the missed charges are invisible, the business seldom knows how much is lost.

Cash slows when events reach finance late. Every week between the event and the invoice is a week added to the time until payment, while the costs of labour and parts have already been paid.

Accuracy suffers when finance reconstructs events from incomplete reports. Customers query charges they do not recognise, and disputes delay payment for the whole invoice.

Finance capacity is consumed by chasing. Instead of managing debtors and forecasting cash, the team spends month end asking operations what happened. And management cannot be fully confident that revenue in the accounts reflects the work actually delivered in the period.

## Common misidentification

The usual response is to ask operations to send reports more often or more carefully. That increases the reporting burden without changing the fact that finance depends on a person remembering.

Another is to give finance access to the operational system and ask them to look. Without a defined list of billable events, finance still has to interpret raw activity and guess what is chargeable.

A third is to treat the problem as an invoicing software issue. A better invoicing tool produces neater invoices for the events it is told about. It cannot bill for events it never hears of.

## Possibility

The possibility is a business where every billable event type is defined, each is captured at the moment it happens in the tool the operational team already uses, and the event flows to finance as a ready-to-bill item with the customer, contract, quantity and evidence attached. Finance reviews a queue of billable events rather than chasing a group chat, and a simple completeness check compares operational activity with what was billed.

Subscription and usage billing platforms show how this works when it is designed in from the start. [Stripe's documentation on recording usage](https://docs.stripe.com/billing/subscriptions/usage-based/recording-usage) describes sending usage as meter events throughout the billing period and aggregating them for the invoice, while noting that recently received events may not appear immediately. The same principle applies to a field service or project business: the event is recorded once, as data, and billing draws on it. The Discovery note on [one-off fees that never reach the first invoice](/discovery/why-one-off-implementation-fees-never-reach-the-first-invoice/) shows what happens when a single event type is left out.

## Intervention

Begin with definitions. For each contract or service type, list the events that create a charge, the evidence that proves each event happened and the operational record where it is, or should be, captured.

Then close the gap event type by event type. Where an event is already captured operationally, make it flow to finance as a billable item. Where it is not captured, add the smallest possible step at the point it happens, such as a field on the job card app or a sign-off on the delivery note. Finally, give someone ownership of billing completeness and a regular check that compares events with invoices.

## Practical next actions

1. **List your billable event types.** For each contract or service type, write down every event that creates a charge, including variations, extras and after-hours work.
2. **Map where each event is recorded.** Note the system, document or person that holds each event today, and mark those that are not recorded anywhere.
3. **Close the unrecorded events first.** Add a simple capture step at the point of work for any billable event that currently lives only in memory.
4. **Create a billable-items queue for finance.** Replace weekly reports with a list that operations updates as events happen, with customer, quantity and evidence.
5. **Assign ownership of completeness.** Give one person responsibility for confirming each month that recorded events and invoices match.
6. **Test a sample monthly.** Pick twenty completed jobs or deliveries at random and trace each to an invoice line, recording any that were missed.

## Diagnostic questions

- Do you have a written list of the operational events that create a charge for each type of contract?
- How does finance learn that a billable event has happened, and how long does that take?
- Which billable events are agreed or performed without being recorded anywhere?
- Who is responsible for making sure every billable event becomes an invoice line?
- When did you last trace a sample of completed work through to invoices to check for missing charges?

## Article summary

When finance cannot see the deliveries, completions, extras and usage that make a charge due, billing depends on someone remembering to pass on the news. That leaves revenue uncollected, slows cash and fills month end with chasing. Defining each billable event, capturing it where the work happens and sending it to finance as a ready-to-bill item turns billing from reconstruction into review. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how billable events reach your finance team and how Mellorca may be able to help.
