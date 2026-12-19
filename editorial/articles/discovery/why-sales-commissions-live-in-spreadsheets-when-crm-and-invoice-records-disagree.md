---
hub: discovery
record_id: DISC-095
slug: why-sales-commissions-live-in-spreadsheets-when-crm-and-invoice-records-disagree
title: Sales commissions depend on spreadsheets because transaction states disagree
description: The CRM says won, the invoice was credited, the bank shows part payment. Why commission runs need one agreed commissionable event before the spreadsheet can go.
lead: The CRM says won, the invoice was credited, the bank shows part payment. Why commission runs need one agreed commissionable event before the spreadsheet can go.
category: Quote-to-Cash & Revenue Operations
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Quote-to-Cash & Revenue Operations
problem_domain: Quote-to-Cash & Revenue Operations
problem_owner: Sales operations or revenue operations lead, with finance owning the figures commission is reconciled to
budget_owner: Chief revenue officer, financial director or managing director
sources:
  - Set up and manage object pipelines | https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines
  - Status transitions and finalization | https://docs.stripe.com/invoicing/integration/workflow-transitions
  - Issue credit notes | https://docs.stripe.com/invoicing/dashboard/credit-notes
  - Set up commissions - Training | https://learn.microsoft.com/en-us/training/modules/configure-manage-order-cash-dyn365-supply-chain-mgmt/8-commissions
  - Pay As You Earn - South African Revenue Service | https://www.sars.gov.za/types-of-tax/pay-as-you-earn/
related:
  - When sales and finance work from different product and price data | /discovery/sales-and-finance-use-different-product-and-price-data/
  - Why sales quotes have to be re-keyed before an order can start | /discovery/why-sales-quotes-have-to-be-re-keyed-before-orders/
  - Why pricing rules end up copied across the CRM, spreadsheets and the ERP | /discovery/why-the-same-pricing-rules-are-maintained-in-three-places-and-drift-apart/
summary: The CRM says won, the invoice was credited, the bank shows part payment. Why commission runs need one agreed commissionable event before the spreadsheet can go.
layout: plain
---
On the twenty-fifth of every month, the sales manager of a distribution business sits down with three exports: closed deals from the CRM, invoices from the accounting system and a bank report of what customers actually paid. The commission run depends on stitching them together. A deal marked won in the CRM was invoiced at a lower amount after a discount. Another was invoiced but credited when the customer returned half the order. A third was paid by a customer whose account name in the bank report does not match the CRM. The spreadsheet that reconciles all of this has grown to eleven tabs, and only one person understands it.

The spreadsheet is not the real problem. It exists because each system holds a different answer to the same question: did this sale happen, and for how much?

## Why the states disagree

Every system in the quote-to-cash chain records a sale at a different moment and with a different meaning. In a CRM, a deal reaches a closed-won stage when the salesperson marks it. HubSpot's documentation on [setting up pipelines](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines) shows the default sales pipeline ending in closed won and closed lost stages, with a probability attached to each stage. That stage reflects the salesperson's judgment that the customer has agreed. It says nothing about what was eventually invoiced or paid.

An invoicing system has its own life cycle. Stripe's documentation on [invoice status transitions](https://docs.stripe.com/invoicing/integration/workflow-transitions) describes invoices moving from draft to open, and then to paid, void or uncollectible. After an invoice is finalised, most amount-related details cannot be edited, and changes are made with credit notes. Its [credit notes guidance](https://docs.stripe.com/invoicing/dashboard/credit-notes) explains that a credit note reduces the amount of an open or paid invoice without voiding the original. So an invoice can show paid while a later credit note has reduced what the customer actually owed.

ERP systems that calculate commission tie it to yet another event. Microsoft's training material on [setting up commissions in Dynamics 365 Supply Chain Management](https://learn.microsoft.com/en-us/training/modules/configure-manage-order-cash-dyn365-supply-chain-mgmt/8-commissions) says commission is calculated at sales line level when a sales order is invoiced, based on revenue or margin, and that returns invoiced against the order credit the commission transactions too. That is a sound design, but only if the sale went through the ERP order process and the commission rules there match what the sales plan promised.

The disagreement is built in. The CRM knows what was agreed. The invoicing system knows what was billed and credited. The bank knows what was received. Commission plans often pay on one of these while referring loosely to another.

## Who feels it, and when it gets worse

Sales operations or the sales manager owns the commission run. Finance owns the numbers it has to agree to. The budget sits with the chief revenue officer or financial director, and in a smaller business with the managing director.

The problem grows sharply with international expansion. New countries bring new currencies, new tax treatment, new payment terms and often a separate invoicing entity. A deal won in rand and invoiced in another currency, with part of it credited later, has to be translated before anyone can agree what commission is due. Each new entity adds another export to the spreadsheet.

## What it costs

The visible cost is the time spent each month reconciling. The less visible costs are larger:

- **Overpayment.** Commission paid on a deal that was later credited or never collected is hard to recover, especially from someone who has since left.
- **Disputes.** Salespeople who cannot see how their commission was calculated assume it was calculated wrongly. Managers spend time defending numbers they assembled by hand.
- **Payroll pressure.** Commission paid to employees runs through payroll. In South Africa, employers deduct employees' tax from remuneration and pay it to SARS monthly, as set out on the [SARS pay-as-you-earn page](https://www.sars.gov.za/types-of-tax/pay-as-you-earn/). A late or disputed commission figure delays the payroll cut-off and forces corrections in a later month.
- **Behaviour.** If the plan pays on closed won, salespeople have a reason to mark deals won early. If it pays on cash received, they have a reason to chase collections, which may or may not be the intention.

The general cost of calculating commissions by hand is covered in [commissions and fees worked out in spreadsheets](/impact/fees-commissions-charges-calculated-in-spreadsheets-error-cost/). This article is about the specific cause that keeps the spreadsheet alive even after people try to automate it.

## Root cause: the plan never chose a source of truth

Most commission plans say something like "commission is paid on sales". That sentence leaves open which system's definition of a sale counts. The person running the spreadsheet makes the choice, case by case, every month. Automating the spreadsheet without making that decision only automates the arguments.

A second cause is that the systems are not linked at the transaction level. If the invoice does not carry the CRM deal reference, nobody can match a credit note back to the deal and the salesperson. The same gap appears in [finance being unable to trace an invoice to the deal that approved it](/discovery/why-finance-cannot-trace-an-invoice-to-its-commercial-approval/), and it is one reason [sales, finance and operations define revenue differently](/discovery/sales-finance-and-operations-define-revenue-differently/).

## A practical intervention

Start with the plan, not the tool.

1. **Pick the commissionable event.** Decide whether commission is earned on invoice, on payment, or on invoice with a clawback if the invoice is credited or written off. Write it into the plan in one sentence that names the system.
2. **Carry one reference end to end.** Make sure every invoice carries the CRM deal or order reference, so that invoices, credit notes and payments can be matched to a salesperson automatically.
3. **Define the adjustments.** Credit notes, discounts given after closing, currency differences and bad debts each need a rule. Most disputes come from these edges, not from normal sales.
4. **Calculate from the chosen system.** Once the event and references are fixed, commission can be calculated in the invoicing or ERP system, or in a dedicated tool fed from it, rather than in a spreadsheet that reinterprets three exports.
5. **Publish the statement.** Give each salesperson a monthly statement that lists the invoices and adjustments behind their figure.

## Diagnostic questions

- Can you say in one sentence which system's record triggers a commission payment?
- When a credit note is raised, does anyone check whether commission was already paid on the original invoice?
- Does every invoice carry a reference that links it to a CRM deal and a salesperson?
- How many commission queries did you handle last quarter, and how many were about adjustments?

## What good looks like

The commission run takes hours, not days. Salespeople can see the invoices behind their number before payday. Credit notes and write-offs adjust commission automatically under rules written into the plan. When the business opens a new country, the new invoicing entity is added to the same matching rules instead of becoming another spreadsheet tab.

## Where Mellorca fits

Mellorca helps businesses define the commissionable event, link CRM, invoicing and payment records with a shared reference, and move the calculation out of spreadsheets into the systems that already hold the transactions.

## Practical next actions

1. Take last month's commission spreadsheet and list every manual adjustment made, grouped by cause: credit notes, discounts, currency, unpaid invoices, mismatched names.
2. Agree with finance and sales leadership which event earns commission, and rewrite the plan wording so it names the system of record.
3. Add the CRM deal or order reference as a required field on every invoice.
4. Write one rule for each type of adjustment, including clawback on credit notes and write-offs.
5. Run the next commission cycle in parallel, old spreadsheet and new rules side by side, and resolve differences before switching.
6. Send each salesperson a statement listing the invoices and adjustments behind their commission.

## Method note

Vendor documentation is cited to show how common systems record sales events, not to recommend a product. Tax treatment of commission depends on the employment relationship; confirm specifics with a tax adviser.
