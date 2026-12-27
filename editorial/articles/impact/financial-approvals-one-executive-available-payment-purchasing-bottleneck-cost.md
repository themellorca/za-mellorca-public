---
hub: impact
record_id: CPS-374
slug: financial-approvals-one-executive-available-payment-purchasing-bottleneck-cost
title: One Executive, Every Approval: The Cost of Payment and Purchasing Bottlenecks
description: When every payment release and larger purchase order waits for the owner or managing director, a single week of travel or leave can stop supplies, cost settlement discounts and leave site teams standing idle.
lead: When every payment release and larger purchase order waits for the owner or managing director, a single week of travel or leave can stop supplies, cost settlement discounts and leave site teams standing idle.
category: Finance
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance
commercial_domain: Finance
primary_pain: Supplier payments and purchase orders above a small amount can only be approved by one executive, so they wait whenever that person is busy, travelling or on leave
primary_cost_mechanism: Missed settlement discounts, supplier account holds and work stoppages, premium emergency purchasing, executive time spent on routine approvals and weaker control from rushed approvals
sources:
  - Set up approval users - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users
  - Approve or reject documents in workflows - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows
related:
  - What Does One Invoice Cost You? The Price of Never Measuring Transaction Processing | /impact/not-measuring-cost-to-process-an-invoice-transaction-processing-cost/
  - The Customers Who Cost More Than They Pay: The Hidden Price of Cost-to-Serve | /impact/customers-consume-more-service-than-they-pay-invisible-cost-to-serve-profitability/
  - Busy Teams, Thin Margins: Pricing Services Without Knowing What They Cost to Deliver | /impact/pricing-services-without-true-delivery-cost-hidden-margin-loss/
summary: When every payment release and larger purchase order waits for the owner or managing director, a single week of travel or leave can stop supplies, cost settlement discounts and leave site teams standing idle.
layout: plain
---
## The payment run that waited for a flight

A Gauteng electrical contractor runs its supplier payments every Thursday. The managing director releases every payment on the banking platform and approves every purchase order above R20,000, because that is how it has always worked and because the bank mandate names only her. One week she is at a client site in Polokwane with poor signal; the next she is on leave for ten days. By the time she is back, a cable supplier has put the account on hold, a hire company has stopped a crane booking, and two site teams have spent half a day waiting for materials that could not be ordered. Nothing was wrong with the spending. It was all budgeted and sensible. The business simply had one key, and the key was away.

## What the pain looks like

Many owner-managed businesses route every financial decision of any size through one person: the owner, the managing director or the financial director. In the early years this is a reasonable control. The owner knows every supplier and every rand. But as volumes grow, the same arrangement turns into a queue. The symptoms are familiar:

- **Payment runs delayed** until the executive has time to log in and release them.
- **Purchase orders waiting** for a signature while projects and production wait for materials.
- **Suppliers calling** to ask when they will be paid, and finance staff with no authority to answer.
- **Settlement discounts missed** because the payment could not be approved in time.
- **Urgent workarounds,** such as staff paying with personal cards or suppliers being asked to deliver on trust.
- **Approvals made in a rush** from a phone between meetings, with little real review.

## Why it is tolerated

Central approval feels safe. Owners worry, with reason, about fraud and overspending, and keeping every approval personal looks like the strongest possible control. Delegating feels like losing sight of the money. The bank mandate and accounting system were set up years ago with one authoriser and nobody has revisited them. And because the executive is usually available, the bottleneck only bites occasionally, so the cost feels like bad luck rather than a design flaw. A broader view of this pattern appears in [work that stalls when the decision-maker is unavailable](/impact/work-stalls-when-decision-maker-unavailable-cost/); in finance, the difference is that the delay has direct cash and supplier consequences.

## How the bottleneck becomes money

The figures below are illustrative assumptions for a business paying about R4 million a month to suppliers. They are not benchmarks.

### Lost settlement discounts

If suppliers representing R1 million a month offer a 2% discount for payment within seven days, and delayed approvals mean half of those discounts are missed, the business forgoes about R10,000 a month, or R120,000 a year.

### Supplier holds and stoppages

When a key supplier places an account on hold, work stops. If two site teams of four people each lose four hours waiting for materials, at an assumed R220 an hour, a single incident costs about R7,000 in idle labour, before any delay penalties on the project.

### Premium buying

When the approved supplier will not deliver, staff buy from whoever will, often at a higher price and without an order. Those purchases are harder to control than the delegated approvals that were avoided.

### Executive time

If the executive spends five hours a week reviewing routine payments and orders, that is more than 250 hours a year of the most expensive time in the business spent checking transactions a trained manager could approve within a limit.

### Weaker control, not stronger

Rushed approvals from a phone are not real review. A control that depends on one tired person approving everything quickly may be weaker than a tiered set of limits with a clear audit trail, a point also covered in [supplier payments with no clear approval trail](/impact/supplier-payments-without-clear-approval-trail-fraud-audit-cost/).

## The commercial trigger point

The issue usually becomes urgent when a supplier stops supplying, when the executive takes extended leave or falls ill, when growth doubles the number of transactions, when an auditor questions how approvals are documented, or when the business is preparing for a sale or a new shareholder who wants to see that it can run without one person. That last case links closely to [dependence on one key person](/impact/key-person-operational-dependency/).

## What better looks like

A business that removes the bottleneck without losing control writes down a simple delegation of authority: who may approve what type of spending, up to which amount, and who stands in when they are away. Routine, budgeted payments to known suppliers are approved within limits by managers; the executive approves only large, unusual or unbudgeted items. The banking platform has at least two authorisers, with dual approval for high values. The accounting system enforces the limits rather than relying on memory. Microsoft's documentation on [setting up approval users in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users) describes purchase amount approval limits per user, a named substitute approver for when the usual approver is unavailable, and an approval administrator who can unblock workflows. Its guide to [approving, rejecting or delegating documents in workflows](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows) explains that requests can be delegated to a substitute to stop records piling up, and that overdue approvals can trigger reminders to the approver and their manager. Every approval is recorded, so the owner can review what was approved in their absence. Designing that delegation and building it into workflows is part of reducing [key-person risk](/topics/resilience-and-key-person-risk/), and putting approval limits, substitutes and reminders into the system is a practical [business automation and AI workflows](/services/business-automation-ai-workflows/) project.

## Practical next actions

1. **Count what waits.** For one month, record every payment and purchase order that waited for the executive, and for how long.
2. **Write a delegation of authority.** Define approval limits by role and spending type, including who approves in each person's absence.
3. **Add a second bank authoriser.** Update the bank mandate so payment runs do not depend on one login.
4. **Set limits in the system.** Configure approval limits and substitutes in the accounting or purchasing system instead of relying on habit.
5. **Keep the executive on exceptions.** Route only large, unbudgeted or unusual items to the top, with a weekly summary of everything else.
6. **Review after three months.** Check missed discounts, supplier holds and approval times against the month you measured.

## Common questions

### Does delegating approvals increase fraud risk?

Not if limits, segregation of duties and an audit trail are in place. Clear tiered limits with dual bank authorisation for large payments are usually stronger than one person approving everything in a hurry.

### What should stay with the owner or executive?

Large, unbudgeted or unusual spending, new suppliers, changes to supplier bank details and anything above a set limit. Routine budgeted payments to known suppliers can sit with managers.

### How quickly can a small business change this?

A written delegation and a second bank authoriser can be in place within weeks. Configuring system limits and substitutes depends on the software, but most modern accounting systems support it.
