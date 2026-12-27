---
hub: discovery
record_id: DISC-142
slug: finance-hears-about-new-revenue-products-only-after-billing-starts
title: Finance hears about new revenue products only after billing starts
description: New bundles and service plans reach the ledger before anyone decides how their revenue is recognised, coded or taxed. How a short finance gate in the launch process prevents the rework.
lead: New bundles and service plans reach the ledger before anyone decides how their revenue is recognised, coded or taxed. How a short finance gate in the launch process prevents the rework.
category: Finance Close & Reconciliation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance Close & Reconciliation
problem_domain: Finance Close & Reconciliation
problem_owner: Financial manager or financial controller
budget_owner: CFO
sources:
  - IFRS - IFRS 15 Revenue from Contracts with Customers | https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/
  - Revenue recognition on sales orders - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/revenue-recognition-so-basics
related:
  - When group companies define the same report lines differently | /discovery/entity-reporting-definitions-differ-between-group-companies/
  - Fixed-asset purchases that never flow from procurement to the register | /discovery/fixed-asset-additions-that-never-flow-from-procurement-to-the-asset-register/
  - Journal approvals in one place, supporting evidence somewhere else | /discovery/journal-supporting-evidence-stored-separately-from-approvals/
summary: New bundles and service plans reach the ledger before anyone decides how their revenue is recognised, coded or taxed. How a short finance gate in the launch process prevents the rework.
layout: plain
---
A Johannesburg software and services company sells a monitoring platform to clients in mining and manufacturing. In September its product team launched a new offer: hardware sensors sold upfront, installation charged on completion, and a twelve-month support plan billed monthly. Sales closed the first deals within weeks. Finance found out in October, when the first invoices appeared in the ledger under the existing "services income" account with standard VAT and no deferral. Nobody had asked whether the support plan should be recognised over the year, whether installation was a separate obligation, which revenue account the sensors belonged to, or how the commission plan would treat the bundle. The financial manager spent the next close unwinding invoices, setting up new items and writing a memo for the auditors.

The product launch was a commercial success. Finance simply heard about it after billing had already started.

## The problem in plain language

New revenue products, bundles, pricing models and service plans are designed and sold before finance has set up how they will be accounted for. The first time finance sees the product is when invoices hit the ledger. By then, revenue may already be recognised in the wrong period, posted to the wrong account, taxed incorrectly or missing from the forecast. Finance then fixes the books after the fact, often while the sales team keeps selling the same product the same way.

## What finance leaders are actually trying to solve

Financial managers describe the problem as "we keep getting surprised by new products" or "nobody tells finance before launch". What they want is a simple, dependable step in the launch process where finance is told about a new offer early enough to decide how it will be recognised, coded and reported, and to configure the systems before the first invoice is raised.

## Evidence and system mechanism

The accounting standard explains why the structure of a product matters to finance. The IFRS Foundation's summary of [IFRS 15 Revenue from Contracts with Customers](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/) sets out five steps: identify the contract, identify the performance obligations, determine the transaction price, allocate the price to each obligation based on relative stand-alone selling prices, and recognise revenue when each obligation is satisfied. A product that bundles hardware, installation and support may contain several obligations, some satisfied at a point in time and some over time. Those are decisions finance has to make for each new offer, and they depend on how the product is designed and sold.

Systems then carry those decisions through item setup. Microsoft's documentation on [revenue recognition on sales orders](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/revenue-recognition-so-basics) in Dynamics 365 Finance shows the mechanism: the revenue price used for accounting is calculated from the setup of each released product, and a revenue schedule assigned to the product determines when revenue is recognised. In its example, one item is deferred until installation, a support item is recognised over twelve months and needs contract start and end dates, and a hardware item is recognised on invoicing because it has no schedule. Microsoft notes that this module has been deprecated in favour of subscription billing, but the principle holds across systems: if the product record does not carry the right setup before the first sale, the system posts revenue the default way.

## Problem owner and why it becomes urgent

The owner is the financial manager or financial controller, with the CFO as budget owner and the head of product or sales as the counterpart. The trigger here is audit findings: an auditor questions how a new offer was recognised, or finds revenue in the wrong period. Other triggers include a move to subscription or service plans, a bundled offer launched to win a large client, a new sales channel, and a fundraising or due-diligence exercise that examines revenue quality.

## The economic consequence

The first cost is rework: credit notes, reissued invoices, journal corrections and a longer close. The second is misstated results. Revenue recognised too early flatters one month and hurts the next, and management decisions are made on figures that later change. The third is tax exposure where VAT treatment was not considered. There are commercial costs too: commissions paid on revenue that is later deferred, and forecasts that ignore how the new product will actually be recognised. The broader operational version of this, where quoting and billing are not ready, is covered in [new products that launch before quoting, billing and invoicing are ready](/discovery/new-products-launch-before-quoting-billing-and-invoicing-are-ready/). The finance version is narrower but harder to fix after the event, because the accounting has already been posted.

## The root cause

The root cause is a launch process that has no finance step. Product and sales teams follow their own checklist, which covers pricing, marketing and sales training, but not revenue recognition, account mapping, tax codes or reporting categories. Finance is treated as a downstream recipient of invoices rather than as a participant in product design. Item records are created by whoever needs to quote first, usually by copying an existing item, so they inherit setup that does not fit the new offer. A related pattern, where recognition follows the invoice rather than the contract, appears in [revenue recognition that starts from the invoice instead of the signed contract](/discovery/revenue-recognition-that-starts-from-the-invoice-instead-of-the-signed-contract/).

## A practical intervention

Add a finance gate to the launch checklist. No new product, bundle or pricing model goes on sale until finance has signed off a short accounting note. Keep the note to one page: what is being sold, how it is priced, what obligations it contains, when revenue is recognised, which accounts and tax codes apply, and how it appears in management reports.

Give finance a standing seat in product planning. A monthly fifteen-minute review of the product pipeline gives finance early sight of what is coming, so the accounting note is not written in the week before launch.

Control item creation. New sellable items should be created from a template by a named person, with revenue, tax and reporting fields completed and checked, rather than copied by whoever needs to quote. The guidance on [why processes break between departments](/insights/why-processes-break-between-departments-and-how-to-close-the-gaps/) explains how to design this kind of handover so it holds.

Check the first invoices. For the first month after launch, finance reviews every invoice for the new product to confirm the setup works as intended.

Tell the auditors early. Share the accounting note for significant new offers before year-end, so questions are answered while the facts are fresh.

## Diagnostic questions

- When did finance last learn about a new product or bundle before its first invoice?
- Does your product launch checklist include revenue recognition, tax and account mapping?
- Who is allowed to create new sellable items in your system, and from what template?
- How many credit notes or journal corrections last year were caused by a new product's setup?
- Could you show an auditor the accounting decision behind each product launched this year?

## What good looks like

Finance knows about new offers weeks before launch. Each one has a short accounting note agreed before sale. Items are created from controlled templates with revenue, tax and reporting setup complete. The first invoices are checked, and corrections are rare. Auditors see the reasoning before they ask for it, and management reports show new products in the right place from the first month.

## Where Mellorca fits

Mellorca helps businesses design the launch gate, the item templates and the handover between product, sales and finance, and configure the systems that carry the decisions, through [digital operations improvement](/services/digital-operations-improvement/). Related reading sits under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic.

## Practical next actions

1. List every product, bundle or pricing model launched in the last year and note when finance first heard about each one.
2. Write a one-page accounting note template covering obligations, recognition timing, accounts, tax and reporting.
3. Add finance sign-off of the accounting note to the product launch checklist.
4. Restrict new sellable item creation to a named person using a template with finance fields completed.
5. Schedule a short monthly product pipeline review that includes finance.
6. Review every invoice for a new product during its first month on sale.

## Common questions

### Does finance need to approve every price change?

No. Routine price changes on existing products rarely change the accounting. The gate is for new products, bundles, service plans and new pricing models, where recognition, tax or reporting may differ.

### What if the product team needs to launch quickly?

The accounting note is short by design. If finance sees the pipeline monthly, most notes can be agreed in days, and launching without one only moves the work into the close.

### Is this only relevant to companies reporting under IFRS?

The detailed rules differ between frameworks, but every business needs to decide when revenue is earned, how it is taxed and where it is reported. Those decisions are easier before the first sale than after it.

*Method note: the company in this article is illustrative and not drawn from a specific client. The IFRS 15 steps are summarised from the IFRS Foundation's page, and the system mechanism from one ERP vendor's documentation for a module it has since deprecated; other systems handle product-level recognition setup in similar ways. This article is not accounting or tax advice, and no savings figures are claimed.*
