---
hub: discovery
record_id: DISC-069
slug: revenue-recognition-that-starts-from-the-invoice-instead-of-the-signed-contract
title: Revenue recognition that starts from the invoice instead of the signed contract
description: The promises, prices and periods that decide when revenue counts are in the agreement, but finance only sees invoices. How to build a contract-to-finance hand-off that gives revenue schedules the right inputs.
lead: The promises, prices and periods that decide when revenue counts are in the agreement, but finance only sees invoices. How to build a contract-to-finance hand-off that gives revenue schedules the right inputs.
category: Contracts & Obligation Management
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Contracts & Obligation Management
problem_domain: Contracts & Obligation Management
problem_owner: Financial controller or finance manager, with the commercial or legal manager responsible for customer contracts
budget_owner: Financial director or CFO
sources:
  - IFRS - IFRS 15 Revenue from Contracts with Customers | https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/
  - How Revenue Recognition works | https://docs.stripe.com/revenue-recognition/methodology
related:
  - Business users cannot see contract status without asking legal | /discovery/business-users-cannot-see-contract-status-without-asking-legal/
  - Contract details typed again into the CRM and the ERP, and why the copies drift | /discovery/contract-details-typed-again-into-the-crm-and-the-erp/
  - When payment terms agreed in a contract never reach the finance system | /discovery/when-payment-terms-agreed-in-a-contract-never-reach-the-finance-system/
summary: The promises, prices and periods that decide when revenue counts are in the agreement, but finance only sees invoices. How to build a contract-to-finance hand-off that gives revenue schedules the right inputs.
layout: plain
---
A software and support company in Pretoria signs a two-year agreement with a corporate client. The contract includes a once-off implementation fee, a monthly platform subscription, twenty hours of training to be used within the first year, and a price increase in the second year. Finance invoices the implementation fee in month one and the subscription monthly. In the accounts, the implementation fee is booked as revenue on the day it is invoiced, and the training hours are not tracked at all. At year-end the auditors ask how revenue on this contract was allocated between what was delivered and what is still owed. The answer requires someone to find the signed contract and rebuild the logic in a spreadsheet.

The problem is not that the finance team does not understand revenue rules. It is that the inputs those rules need, the promises made, the prices agreed and the periods covered, are in the signed contract, while the accounting system only sees invoices.

## What revenue recognition actually needs from the contract

For businesses reporting under International Financial Reporting Standards, the starting point is IFRS 15. The IFRS Foundation's page on [IFRS 15 Revenue from Contracts with Customers](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/) sets out the core principle that revenue is recognised to depict the transfer of promised goods or services to customers, in an amount reflecting the consideration the entity expects to be entitled to. It describes five steps: identify the contract, identify the performance obligations, determine the transaction price, allocate that price to the performance obligations, and recognise revenue as each obligation is satisfied, either at a point in time or over time.

Read those steps with a signed agreement beside you and a pattern appears. Almost every input comes from the contract, not from the invoice: what was promised, what the total price is including discounts and variable elements, how the price should be split across the promises, and over what period each promise is delivered. Invoices tell you when the customer was billed. They do not tell you when the obligation was met.

Many South African small businesses report under the IFRS for SMEs standard rather than full IFRS, and the details differ, but the practical point is the same: the facts needed to recognise revenue correctly sit in the agreement.

## What billing tools assume

Billing platforms with revenue features make this dependency explicit. Stripe's explanation of [how its revenue recognition works](https://docs.stripe.com/revenue-recognition/methodology) says each invoice line item is treated as its own performance obligation, and that revenue is deferred and then spread evenly over the period set on the line item. It also states that if no period is set on a line item, the full amount is recognised when the invoice is finalised. In other words, the system will produce an answer either way. Whether the answer is right depends on whether someone translated the contract into the correct line items and service periods when the billing was set up.

That is exactly where disconnection happens. The person who sets up billing works from a sales summary or an email, not from the signed agreement. Training hours, delivery milestones, free months, or a second-year price change are left out, or entered as a single undifferentiated amount.

## Who owns the problem and why it surfaces

The day-to-day owner is usually the financial controller or finance manager, working with whoever manages customer contracts on the commercial or legal side. The budget owner is the financial director or chief financial officer. The issue tends to surface during a change in how contracts are handled: when a business formalises its contract management, starts selling bundles of products and services, raises investment, or faces its first audit where revenue is a key risk area.

## What it costs

The immediate costs are time and rework: spreadsheets that rebuild revenue schedules by hand at month-end, journal adjustments to correct earlier periods, and audit queries that take days to answer. The larger risk is misstated results. Revenue recognised too early flatters one period at the expense of the next. Promises not tracked, such as training hours, can become disputes when the customer asks for them. The gap between what was sold and what is reported is discussed in [why sales, finance and operations each define revenue differently](/discovery/sales-finance-and-operations-define-revenue-differently/).

## Root cause

There is no structured hand-off from the signed contract to the finance system. The contract is approved by sales and legal, and finance receives a summary or an invoice instruction. The performance obligations, allocation logic and service periods are never captured as data. Related symptoms appear in [contract terms that never make it into billing rules](/discovery/when-contract-terms-never-make-it-into-the-billing-rules/) and in [revenue leakage that only shows up at month-end](/discovery/why-revenue-leakage-only-shows-up-at-month-end-reconciliation/).

## What good looks like

When a customer contract is signed, finance receives a short contract summary with a fixed structure: each distinct promise, its price or allocated value, how and when it is delivered, any variable or discounted elements, and the dates of price changes. Billing is set up from that summary, with line items and service periods that match the promises. Delivery events that drive recognition, such as completed implementation or training hours used, are recorded in an operational system finance can see. Amendments go through the same summary. The revenue schedule can be traced back to the clause that created it.

For the billing side of this hand-off, see [when revenue is earned but billing still waits](/patterns/when-revenue-is-earned-but-billing-still-waits/).

## Questions to ask yourself

- For your five largest customer contracts, can finance list each distinct promise and its value without reading the agreement?
- Are once-off fees, such as implementation or onboarding, recognised when invoiced or when delivered?
- Do your billing line items carry service periods that match the contract?
- Who tells finance when a contracted deliverable has been completed?
- When a contract is amended mid-term, how does the revenue schedule change?

## Where Mellorca fits

Mellorca helps finance and commercial teams design the contract-to-finance hand-off, define a standard contract summary, and configure billing and operational systems so that service periods and delivery events are captured as data. Accounting judgements remain with your finance team and auditors; the aim is to give them clean, traceable inputs.

## Practical next actions

1. Pick three recent contracts that bundle products or services and list every distinct promise in each.
2. Compare those promises with the invoice line items and service periods set up in your billing system.
3. Design a one-page contract summary that sales or legal completes at signature and hands to finance.
4. Agree with your auditor or accountant how each common type of promise in your contracts should be treated.
5. Record delivery events that affect recognition, such as completed implementations, in a system finance can access.
6. Route every contract amendment through the same summary so that revenue schedules are updated at the same time.
