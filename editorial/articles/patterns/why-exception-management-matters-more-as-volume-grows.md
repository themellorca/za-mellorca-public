---
hub: patterns
record_id: PAT-419
slug: why-exception-management-matters-more-as-volume-grows
title: Why Exception Management Matters More as Volume Grows
description: At forty orders a day one attentive owner catches the odd ones. At three hundred, problem orders pile up in chat groups with no reason, owner or deadline. Exceptions need their own process.
lead: At forty orders a day one attentive owner catches the odd ones. At three hundred, problem orders pile up in chat groups with no reason, owner or deadline. Exceptions need their own process.
category: Orders, Fulfilment & Logistics
published_date: 2027-01-01
updated_date: 2027-01-01
eyebrow: Orders, Fulfilment & Logistics
pattern_family: Orders, Fulfilment & Logistics
observable_condition: As daily orders rise, problem orders are spotted by whoever is packing, flagged in chat and handled when someone has time; some stall for days, some ship when they should have been stopped.
primary_identification: Exception handling that has not scaled: no detection rules, single queue, reason codes, owners or time measurement for exceptions, so their growing number depends on individual attention.
commercial_value_dimensions: Throughput, fulfilment cost, fraud and return losses, customer experience and management visibility
sources:
  - https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/holding-fulfillments | https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/holding-fulfillments
  - Hold fulfillment order | https://help.shopify.com/en/manual/shopify-flow/reference/actions/hold-fulfillment
  - Add a condition to a cloud flow in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/add-condition
  - Create and test an approval workflow with Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/modern-approvals
related:
  - When Warehouse, Sales and Finance Disagree About Order Status | /patterns/when-warehouse-sales-and-finance-disagree-about-order-status/
  - Why Logistics Visibility Reduces Support Workload | /patterns/why-logistics-visibility-reduces-support-workload/
  - Why Manual Picking or Allocation Rules Become Bottlenecks | /patterns/why-manual-picking-or-allocation-rules-become-bottlenecks/
summary: At forty orders a day one attentive owner catches the odd ones. At three hundred, problem orders pile up in chat groups with no reason, owner or deadline. Exceptions need their own process.
layout: plain
---
## Observable condition

A Cape Town online retailer of outdoor and camping gear processed about forty orders a day two years ago. The owner personally checked anything odd: an address that looked incomplete, a first-time customer placing a very large order, an item that was showing in stock but could not be found on the shelf. Those checks took ten minutes a day and nobody thought of them as a process.

Now the business ships three hundred orders a day, more during the Black Friday period and before the December holidays. The same kinds of oddities still occur, but there are many more of them. They are noticed by whoever happens to be packing, flagged in a WhatsApp group, and handled when someone has time. Some orders sit untouched for days because everyone assumed someone else had dealt with them. Others ship when they should have been stopped. The owner can no longer see which orders are stuck, why, or for how long.

## Realisation

The realisation is that exceptions do not stay small as a business grows. If a fixed share of orders needs attention, the number of exceptions grows with volume, and the informal way of catching them stops working long before the main process does. The routine orders flow; the unusual ones pile up in a place nobody manages.

At low volume, exception handling is a habit of one attentive person. At higher volume, it is a workload that needs its own rules, owners and visibility, just like picking or invoicing.

**Realisation prompt:** right now, could you list every order that is stopped for a problem, the reason it is stopped and who is responsible for resolving it?

## Identification

This is a pattern of exception handling that has not scaled with volume. The visible symptoms are orders that stall without explanation, problems flagged in chat groups and forgotten, risky orders shipped by mistake, and customers chasing orders that were quietly held. The common assumption is that the team needs to be more careful. The structural cause is that exceptions have no defined detection rules, no single queue, no reason codes and no owners, so they rely on someone noticing and remembering.

It overlaps with the pattern of [order exceptions managed in email](/patterns/when-order-exceptions-are-managed-in-email/), which looks at where exceptions are discussed. This article looks at what happens to exception handling as order volume rises, and why a method that worked at forty orders fails at three hundred.

## Diagnosis

- **Detection depends on people noticing.** There are no rules that stop an order automatically when it matches a known risk, such as a high value, an incomplete address or a flagged customer.
- **There is no single place for stopped orders.** Problem orders are mentioned in chat, email and sticky notes, so nobody sees the full list.
- **Reasons are not recorded.** Without a reason attached, the next person cannot tell why an order is stopped or what would release it.
- **Ownership is unclear.** Address problems, stock problems and payment problems each need a different person, but they all land in the same informal channel.
- **Time stopped is not measured.** Nobody knows how long the average exception takes to resolve, so slow ones are not noticed until the customer complains.

Commerce platforms provide the building blocks for a managed exception process. [Shopify's help documentation on fulfillment holds](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/holding-fulfillments) describes placing an order's fulfillment on hold when an issue prevents shipping, such as high fraud risk, unavailable inventory, or an order cost or quantity above a set limit, choosing a hold reason, and releasing the hold once the issue is resolved; held orders move out of the unfulfilled list while their inventory stays reserved. [Shopify Flow's hold fulfillment action](https://help.shopify.com/en/manual/shopify-flow/reference/actions/hold-fulfillment) lets a business automate the same step, with example workflows that hold orders when the risk level is high, when the order value exceeds a threshold, or when a customer places several orders within 24 hours so that shipping can be consolidated. Those features turn an exception from a chat message into a visible status with a reason. Businesses on other platforms can build the same logic with general workflow tools: [Microsoft's Power Automate guidance on adding a condition to a cloud flow](https://learn.microsoft.com/en-us/power-automate/add-condition) shows how a flow runs one set of actions when a comparison is true, such as a quantity at or above a threshold, and another when it is false, and recommends testing both branches before relying on the flow. The same tool can hand the exception to the right person: [Microsoft's guidance on creating an approval workflow in Power Automate](https://learn.microsoft.com/en-us/power-automate/modern-approvals) describes a flow that adds a request to an approvals centre, emails the assigned approver, and records the decision and comments once they respond, so an order held for a value or risk check has a named owner and a recorded outcome.

## Commercial impact

The commercial value at stake is throughput, fulfilment cost, customer experience, risk and management capacity.

Unmanaged exceptions slow the whole operation. Packers stop to ask questions, orders are picked and then put back, and the same problem is discussed by several people.

Some exceptions turn into direct losses. A fraudulent order that ships, an order sent to an incomplete address and returned, or a large order shipped without a check can cost more than the margin on many routine orders.

Customers feel the delay. An order held for a reason nobody recorded is an order nobody is resolving, and the customer finds out only when they ask where it is.

Management loses sight of the business. When exceptions are invisible, the owner cannot tell whether problems are rare and well handled or growing quietly, and cannot decide where to invest.

## Common misidentification

The usual response is to hire another person to watch for problems. That adds capacity but keeps detection manual, and the new person learns the same informal habits.

Another is to treat each exception as a one-off. Looked at individually, every stuck order has its own story; looked at together, most fall into a handful of repeat categories that could be detected and routed by rule.

A third is to try to eliminate exceptions entirely. Some exceptions are genuine and need judgement. The goal is to see and manage them, not to pretend they will stop.

## Possibility

In a better state, the business knows its common exception types and has rules to detect them as orders arrive. Matching orders are stopped automatically, with a recorded reason, and appear in one queue. Each reason has an owner. Time in the queue is visible, so slow exceptions are escalated before customers notice. Routine orders flow untouched, and the people who handle exceptions spend their time resolving them rather than finding them. The pattern on [manual exceptions becoming the normal process](/patterns/when-manual-exceptions-become-the-normal-process/) describes what happens when this step is skipped for too long.

## Intervention

Start by counting. For two weeks, record every order that needed attention, why, who dealt with it and how long it took. The list usually shows that a few reasons account for most exceptions. Those are the first candidates for automatic detection and routing. The [inventory and order operations](/topics/inventory-and-order-operations/) topic page collects related patterns, and our [business automation service](/services/business-automation/) helps businesses design exception rules, queues and escalations that scale with order volume.

## Practical next actions

1. **Log two weeks of exceptions.** Record each stopped or problem order with its reason, owner and time to resolve.
2. **Group the reasons.** Identify the handful of exception types that account for most of the volume.
3. **Write detection rules.** Define the conditions that should stop an order automatically, such as value thresholds, address gaps or flagged customers.
4. **Create one exception queue.** Use holds or statuses in your order system so every stopped order is visible in one place with its reason.
5. **Assign owners by reason.** Route stock, address, payment and risk exceptions to the person who can resolve each.
6. **Track time to resolve.** Review weekly how long exceptions wait and escalate any that pass an agreed limit.

## Common questions

### At what order volume does this become a problem?

There is no fixed number. It becomes a problem when the person who used to catch exceptions can no longer see them all, which often happens when more than one person handles orders on a shift.

### Will automatic holds stop good orders?

Some, at first. Start with conservative rules, review what they catch, and adjust thresholds until most held orders genuinely need attention.

### Do we need a new system to manage exceptions?

Often not. Many order and commerce platforms already support holds, statuses, tags and automated rules. The work is usually in deciding the rules and owners, then configuring what you have.

## Diagnostic questions

- How many orders are stopped for a problem today, and where would you look to find out?
- Does every stopped order have a recorded reason and an owner?
- Which three exception types occur most often?
- How long does the average exception take to resolve?
- Has any order shipped in the past month that should have been stopped?

## Article summary

As order volume grows, so does the number of orders that need attention, and the informal way of catching them breaks down. Defining exception types, detecting them by rule, holding them in one visible queue with reasons and owners, and tracking how long they wait lets the business grow without losing control of the orders that go wrong. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how exceptions are handled in your operation and how Mellorca may be able to help.
