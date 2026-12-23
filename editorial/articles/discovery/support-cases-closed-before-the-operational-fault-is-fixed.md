---
hub: discovery
record_id: DISC-182
slug: support-cases-closed-before-the-operational-fault-is-fixed
title: Support cases closed while the operational fault behind them stays open
description: Fast resolution figures can hide a warehouse, billing or product-data fault that keeps generating complaints. How to flag causes, open problem records and give them an owner.
lead: Fast resolution figures can hide a warehouse, billing or product-data fault that keeps generating complaints. How to flag causes, open problem records and give them an owner.
category: Customer Service & Support Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Customer Service & Support Operations
problem_domain: Customer Service & Support Operations
problem_owner: Customer service or support operations lead, with operational fault owners
budget_owner: COO or operations director
sources:
  - Managing problems with your IT service desk - Jira Service Management Data Center 10.2 - Atlassian Documentation | https://confluence.atlassian.com/servicemanagementserver102/managing-problems-with-your-it-service-desk-1473875266.html
  - Define settings for parent and child cases | https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-settings-parent-child-cases
related:
  - Help articles cannot fix account problems when they cannot see the account | /discovery/help-articles-cannot-fix-account-problems-without-live-account-data/
  - Customers have to repeat their problem after every handoff | /discovery/customers-repeat-the-same-problem-after-every-handoff/
  - Customer sentiment is detected but never changes how tickets are routed | /discovery/customer-sentiment-is-detected-but-never-changes-routing/
summary: Fast resolution figures can hide a warehouse, billing or product-data fault that keeps generating complaints. How to flag causes, open problem records and give them an owner.
layout: plain
---
An online homeware retailer in Cape Town receives a complaint: a customer ordered a set of six glasses and received four. The agent apologises, arranges for the missing two to be couriered, and closes the case as resolved. The customer is happy. Over the next month the same thing happens forty more times, each handled by a different agent, each closed within a day. Nobody notices that the warehouse's pick list shows the product as a single unit rather than a set of six after a supplier changed its packaging code. The help desk reports excellent resolution times. The warehouse keeps short-shipping, and the business keeps paying for second deliveries.

Every case was closed correctly from the customer's point of view. The operational fault behind them stayed open.

## The problem in plain language

A support case has two possible endings. The customer's immediate need can be met: a replacement sent, a refund issued, a setting changed. Or the cause that produced the problem can be fixed: a product record corrected, a process changed, a supplier issue resolved. Most help desks are designed and measured around the first ending. Agents are rewarded for closing cases quickly, and the case status has no way of showing that the customer is sorted but the underlying fault is still there. So the cause is never handed to anyone, and it keeps generating new cases.

The symptoms are recurring complaints of the same type, resolution statistics that look healthy while complaint volumes stay high, workarounds that agents repeat by memory, and operational teams who learn about faults months late, if at all.

## What customer service leaders are actually trying to solve

Service managers describe this as "we fix the same thing every week" or "the numbers look fine but customers are still unhappy". They want to keep closing customer cases promptly, while making sure the underlying fault is recorded, owned by the team that can fix it, and tracked until it is gone.

## Separating the customer's case from the underlying problem

IT service management has a long-standing answer to this, and it transfers well to non-IT operations. Atlassian's guide to [managing problems with your IT service desk](https://confluence.atlassian.com/servicemanagementserver102/managing-problems-with-your-it-service-desk-1473875266.html) states that problem management seeks to prevent incidents from happening again. A team member records the problem and links all related incidents to it; workarounds used to resolve those incidents are recorded; known errors are added to the knowledge base with their symptoms and workarounds; and the problem is resolved by proposing a change that removes the root cause. The customer's incident and the underlying problem are separate records with separate owners.

Customer service platforms offer a lighter version of the same structure. Microsoft's documentation on [parent and child case settings](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-settings-parent-child-cases) describes using parent and child cases to track the same issue affecting multiple customers, or work that needs to be done by other departments. Administrators choose a closure rule, including one that prevents the parent case from being closed until all child cases are closed. That rule can be used to keep the operational fix visible: the customer-facing work and the fix belong to one structure, and the record of the fault cannot be closed while its parts remain open.

## Why this becomes urgent

A new channel launch often exposes the gap. When a business adds online ordering, a marketplace listing or a new delivery partner, a fresh set of operational faults appears: wrong product data, missing delivery zones, mismatched pricing. Each one generates a stream of customer cases. If agents close them one at a time, the fault lives on, and the new channel's reputation suffers in its first months. Other triggers include a rise in repeat complaints, a cost review that finds large spending on redeliveries or goodwill credits, and a supplier or system change that nobody connected to the spike in cases that followed.

## The economic consequence

The cost repeats with every new case: agent time, courier fees for second deliveries, refunds and goodwill credits. Because each case is cheap on its own, the total rarely appears in any single report. There is a customer cost: some customers experience the fault more than once and stop buying. There is a management cost: resolution and satisfaction metrics give a false picture, so leaders invest in the wrong places. And the operational teams that could fix the cause never see the evidence, a pattern explored in [the cost of complaints that are recorded but never analysed](/impact/complaints-recorded-not-analysed-recurring-causes-repeat-failure-cost/).

## The root cause

The root cause is that the help desk has only one definition of done, and it belongs to the customer conversation. There is no record type, status or field for "this case points to a fault elsewhere in the business", no agreed owner for faults in warehouse, billing, product data or supplier processes, and no route from support to those owners. Agent targets based on closure speed reinforce the pattern, because raising a fault takes time and earns nothing. The underlying principle, that recurring problems reveal design gaps in systems rather than individual mistakes, is discussed in [what your recurring problems are telling you about your systems](/insights/what-your-recurring-problems-are-telling-you-about-your-systems/).

## A practical intervention

Add a "cause outside support" flag. When an agent resolves a case caused by something support cannot fix, they tick a field and choose a cause category: product data, warehouse, billing, delivery partner, supplier or system. This takes seconds and does not delay closing the customer's case.

Create a problem record for repeated causes. When three or more flagged cases share a cause in a week, a team lead opens a problem record, or a parent case, and links the customer cases to it. The record describes the fault, the workaround agents are using and the evidence.

Name an owner outside support. Agree in advance which manager owns each cause category, and assign each problem record to them with a target date for a fix or a decision.

Close the problem only when the fault is gone. The problem record stays open until the cause is fixed and new cases of that type have stopped. Use the closure rule in your help desk, if it has one, so the record cannot be closed while linked work remains.

Report on problems, not just cases. Each month, show open problem records, their age, the number of linked cases and the estimated cost. Pair it with the review discipline in [why incident reviews must change the controls that failed](/discovery/why-incident-reviews-must-change-the-controls-that-failed/).

## Diagnostic questions

- Which three complaint types did your team resolve most often last quarter, and has the cause of any of them been fixed?
- Can an agent record that a case was caused by a fault outside support, and does anyone read that record?
- Who owns product data, warehouse and billing faults that customers report through support?
- How much did redeliveries, refunds and goodwill credits for repeat fault types cost last year?
- Do agent targets reward raising underlying faults, or only closing cases quickly?

## What good looks like

Customer cases are still closed promptly. Alongside them, a short list of problem records shows each recurring fault, its owner outside support, the cases linked to it and a target date. Problem records close only when the fault is fixed and the related cases stop. Monthly reporting shows the cost of open problems, and repeat complaint types decline over time instead of becoming part of the routine.

## Where Mellorca fits

Mellorca helps service teams add cause flags, problem records and parent-child case structures to their help desk, agree owners for faults in other departments, and build reporting that shows what recurring faults cost, through [digital operations improvement](/services/digital-operations-improvement/). Related reading is collected under our [sales and customer operations](/topics/sales-and-customer-operations/) topic.

## Practical next actions

1. List the five most frequent resolved case types from the last quarter and check whether their causes were fixed.
2. Add a cause-outside-support field with a short list of cause categories to the case form.
3. Agree an owning manager for each cause category in operations, finance and product.
4. Set a rule for when repeated causes become a problem record or parent case, and who opens it.
5. Configure the help desk so problem records cannot close while linked work is open, where supported.
6. Start a monthly report of open problem records with linked case counts and estimated cost.

## Common questions

### Should agents keep customer cases open until the root cause is fixed?

Usually not. The customer's need should be met and the case closed promptly, while the fault is tracked separately on a problem record with its own owner.

### Is problem management only for IT departments?

No. The same idea works for warehouse, billing, product data and supplier faults. Any team that fixes causes reported through support can own problem records.

### How many repeated cases should trigger a problem record?

Start with a simple rule, such as three cases with the same cause in a week, and adjust it. The point is to make the trigger explicit rather than relying on someone noticing.

*Method note: this article uses Atlassian and Microsoft documentation to illustrate how service desks separate customer cases from underlying problems. Other help desks offer similar structures, so check the documentation for the system you use. The scenario is illustrative.*
