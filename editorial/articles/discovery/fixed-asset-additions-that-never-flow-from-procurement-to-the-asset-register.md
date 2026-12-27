---
hub: discovery
record_id: DISC-141
slug: fixed-asset-additions-that-never-flow-from-procurement-to-the-asset-register
title: Fixed-asset purchases that never flow from procurement to the register
description: Assets bought through purchasing reach the register months later, rebuilt from invoices and guesses. How to flag assets on the request and let the order create the asset record.
lead: Assets bought through purchasing reach the register months later, rebuilt from invoices and guesses. How to flag assets on the request and let the order create the asset record.
category: Finance Close & Reconciliation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance Close & Reconciliation
problem_domain: Finance Close & Reconciliation
problem_owner: Financial controller or financial manager
budget_owner: CFO
sources:
  - Acquire assets through procurement - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/fixed-assets/acquire-assets-procurement
  - Acquire fixed assets - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/fa-how-acquire
  - https://www.sars.gov.za/lapd-intr-in-2012-47-wear-and-tear-depreciation-allowance | https://www.sars.gov.za/lapd-intr-in-2012-47-wear-and-tear-depreciation-allowance
related:
  - Manual currency conversions that create avoidable month-end adjustments | /discovery/manual-currency-conversions-create-avoidable-month-end-adjustments/
  - Accrual inputs arrive in a different format from every department | /discovery/accrual-inputs-arrive-in-a-different-format-from-every-department/
  - Finance waits for operational teams to email the final numbers | /discovery/finance-waits-for-operations-to-email-the-final-numbers/
summary: Assets bought through purchasing reach the register months later, rebuilt from invoices and guesses. How to flag assets on the request and let the order create the asset record.
layout: plain
---
A logistics company in Durban runs a fleet of trucks, two depots and a workshop. In the last year it bought forklifts, racking, a dozen laptops, a tyre changer and a refrigerated trailer. Each purchase went through procurement: a requisition, an order, a delivery and a supplier invoice. None of them went into the fixed asset register at the same time. The creditors team posted the invoices to a general "capital purchases" account, and at year-end the accountant worked through that account line by line, asking depot managers what each item was, where it sits and when it was first used. Some laptops were expensed, some capitalised. The refrigerated trailer was capitalised at the deposit amount because the balance was paid on a different invoice. Depreciation for the year was calculated on a list that was three months late and partly guessed.

The procurement process worked. The asset register simply sat at the end of a separate trail that nobody linked to it.

## The problem in plain language

Assets are bought through the normal purchasing process but recorded in the fixed asset register later, by a different person, from information that has to be reconstructed. The purchase order knows what was ordered and for whom. The goods receipt knows when it arrived. The invoice knows the cost. The asset register needs all three, but receives none of them automatically. Finance fills the gap at month-end or year-end with spreadsheets, emails and guesswork.

The symptoms are a capital clearing account that keeps growing, assets added to the register months after they were put to use, depreciation that starts on the wrong date, items capitalised that should have been expensed and the reverse, and an auditor's list of additions that cannot be traced to an order.

## What finance teams are actually trying to solve

Financial controllers put it as "our asset register is always behind", "we cannot trace additions to purchases" or "capital spend is coded wrongly". What they want is for an asset purchase to be flagged as an asset when it is ordered, created in the register when it is received or invoiced, and costed correctly without a year-end investigation.

## Evidence and system mechanism

Accounting systems are designed to connect these steps. Microsoft's documentation on [acquiring assets through procurement](https://learn.microsoft.com/en-us/dynamics365/finance/fixed-assets/acquire-assets-procurement) in Dynamics 365 Finance describes how the fixed asset and payables modules can be linked so that a fixed asset is created automatically when a product receipt or vendor invoice is posted with a new-asset option selected, and how the acquisition can be posted from the vendor invoice or held back for finance to post through an acquisition proposal. It also describes a capitalisation threshold set per asset group, so that an asset bought below the threshold is created without depreciation and one at or above it is set to depreciate. One purchasing line creates one asset regardless of quantity, so ordering several assets on one line needs care.

Smaller systems offer the same idea. Microsoft's article on [acquiring fixed assets in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/fa-how-acquire) explains that a purchase order or invoice line can be typed as a fixed asset, that a new asset can be created from the line, and that posting a purchase invoice can create several identical asset cards at once, for example when the company buys a batch of the same computers.

South African tax rules add a reason to get classification right at the point of purchase. SARS [Interpretation Note 47 on the wear-and-tear or depreciation allowance](https://www.sars.gov.za/lapd-intr-in-2012-47-wear-and-tear-depreciation-allowance) (Issue 5) explains that a small item costing less than R7 000 that functions in its own right can be written off in full in the year it is acquired, and that items forming part of a set cannot be split to fall under that amount. That decision is far easier to make with the order in front of you than from a ledger line a year later.

## Problem owner and why it becomes urgent

The owner is the financial controller or financial manager, working with the procurement lead; the CFO holds the budget. Close-cycle pressure is the usual trigger: when the month-end deadline tightens, the asset clearing account becomes the item that holds up the balance sheet. Others include an audit finding on unsupported additions, a capital programme that multiplies the number of asset purchases, a lender asking for an asset schedule, and an ERP project that asks how assets should be acquired.

## The economic consequence

The labour cost falls on finance at the worst time, in the close and the year-end audit. The accounting cost is depreciation charged from the wrong date and assets misclassified between capital and expense, which distorts profit and the balance sheet. The tax cost is allowances claimed late or wrongly. And there is a control cost: assets with no link to the order that bought them are harder to locate, insure and dispose of, and harder to defend when an auditor asks for support.

## The root cause

The root cause is a missing link between two processes that were designed separately. Purchase requests do not ask whether the item is an asset, so orders do not carry an asset group, location or user. Receiving does not trigger asset creation. Invoices are coded to a clearing account rather than to an asset. And there is often no agreed capitalisation policy that buyers and requesters can apply at the point of ordering. The same pattern of information arriving without enough detail to act on is described in [purchase requests that arrive without enough information to approve](/discovery/purchase-requests-that-arrive-without-enough-information-to-approve/).

## A practical intervention

Write a short capitalisation policy. State the threshold, the asset groups, the treatment of sets and components, and what counts as an improvement rather than a repair. Share it with procurement and with the people who request assets.

Flag assets on the request. Add a question to the purchase request asking whether the item is an asset, and capture the asset group, location and responsible person at that point.

Use the system's asset link. Turn on the setting that creates an asset from the order line at receipt or invoice, and decide whether acquisitions post automatically or through a finance review. One order line per asset, or the multiple-asset option where your system has it.

Close the clearing account. Analyse what sits in any capital clearing account today, create the missing assets, and stop new invoices being coded there without an asset reference.

Review additions monthly. Compare new assets against goods received in the month, so differences are found in weeks rather than at year-end. The guidance on [reducing spreadsheet-based reconciliation](/insights/how-to-reduce-spreadsheet-based-reconciliation/) applies directly.

## Diagnostic questions

- Does your purchase request ask whether the item is a fixed asset?
- How long, on average, between an asset arriving and appearing in the register?
- What is the balance in your capital clearing or suspense account today, and how old is it?
- Could you trace last year's five largest additions to the orders that bought them?
- Do buyers and requesters know your capitalisation threshold?

## What good looks like

Asset purchases are flagged when they are requested. The order carries the asset group, location and owner. The asset is created when it is received or invoiced, at the invoiced cost, and depreciation starts from the right date. The capital clearing account is close to zero every month. Each addition in the register links back to an order, a receipt and an invoice, and the year-end asset schedule is a report, not a project.

## Where Mellorca fits

Mellorca helps businesses connect purchasing, receiving and the fixed asset register in the systems they already run, and design the request and policy changes that make the link work, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading sits under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic.

## Practical next actions

1. Write a one-page capitalisation policy with threshold, asset groups and treatment of sets, and agree it with your auditors.
2. Add an asset question, asset group and location to the purchase request form.
3. Switch on asset creation from order lines at receipt or invoice in your accounting system.
4. Analyse the capital clearing account, create the missing assets and stop new postings without an asset reference.
5. Compare new assets with goods received every month and investigate any difference.
6. Brief procurement and depot or site managers on the new route for asset purchases.

## Common questions

### Should every asset purchase create an asset automatically?

Not necessarily. Many businesses let the system create the asset record at receipt or invoice but keep the acquisition posting for finance to review. The point is that the record is created from the order, not rebuilt later.

### What about small items like laptops and tools?

Your capitalisation policy should say how they are treated. SARS guidance allows certain small items under R7 000 to be written off in full, but sets cannot be split, so the decision is best made when the order is placed.

### Who should decide whether something is an asset?

Finance should own the policy. The requester and buyer apply it on the request, and finance reviews additions monthly so mistakes are corrected quickly.

*Method note: the logistics company in this article is illustrative and not drawn from a specific client. The system mechanisms come from one ERP vendor's documentation, and other systems offer similar features. The tax point is summarised from SARS Interpretation Note 47 (Issue 5); this article is not tax advice, and no savings figures are claimed.*
