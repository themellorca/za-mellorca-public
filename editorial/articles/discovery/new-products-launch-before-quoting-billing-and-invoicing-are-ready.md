---
hub: discovery
record_id: DISC-100
slug: new-products-launch-before-quoting-billing-and-invoicing-are-ready
title: New products launch before quote-to-cash workflows are ready
description: Marketing and sales are ready on launch day, but nobody can invoice the new product cleanly. A short readiness gate that tests the whole quote-to-cash path first.
lead: Marketing and sales are ready on launch day, but nobody can invoice the new product cleanly. A short readiness gate that tests the whole quote-to-cash path first.
category: Quote-to-Cash & Revenue Operations
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Quote-to-Cash & Revenue Operations
problem_domain: Quote-to-Cash & Revenue Operations
problem_owner: Revenue operations or sales operations lead, with finance signing off billing and revenue treatment
budget_owner: Chief revenue officer, financial director or chief operating officer
sources:
  - Manage products and prices | https://docs.stripe.com/products-prices/manage-prices
  - Tax Invoices - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/tax-invoices/
  - IFRS - IFRS 15 Revenue from Contracts with Customers | https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/
related:
  - Why sales quotes have to be re-keyed before an order can start | /discovery/why-sales-quotes-have-to-be-re-keyed-before-orders/
  - Why you cannot measure the time from accepted quote to first invoice | /discovery/why-you-cannot-measure-time-from-accepted-quote-to-first-invoice/
  - Sales commissions depend on spreadsheets because transaction states disagree | /discovery/why-sales-commissions-live-in-spreadsheets-when-crm-and-invoice-records-disagree/
summary: Marketing and sales are ready on launch day, but nobody can invoice the new product cleanly. A short readiness gate that tests the whole quote-to-cash path first.
layout: plain
---
The new service bundle was announced on a Monday. Marketing had the landing page ready, the sales team had a slide deck and the first customer signed on Wednesday. On Thursday the billing clerk asked how to invoice it. There was no product code in the accounting system, no price in the CRM, no rule for how the setup fee and the monthly fee should appear on the invoice and no answer on whether part of it was zero-rated for an export customer. The first invoice went out three weeks late, typed by hand, with a description the customer queried.

A new product is ready to sell when it can be quoted, ordered, invoiced, collected and reported without anyone improvising. In many growing businesses, the launch date is set by marketing and sales readiness, and the quote-to-cash steps catch up afterwards.

## What the launch checklist usually misses

Launch plans tend to cover the visible things: positioning, pricing page, sales training, perhaps a promotion. They rarely include the plumbing behind a sale:

- a product or service record, with a code, in every system that will touch the sale;
- a price that the CRM, the quoting tool and the invoicing system all agree on;
- billing rules: one-off or recurring, in advance or arrears, how setup fees, discounts and usage appear;
- tax treatment, including VAT and any cross-border considerations;
- revenue treatment, so finance knows when the income is earned;
- reporting categories, so the new product shows up as itself in management reports instead of under "other".

Each of these has an owner in a different team, and none of them is visible to the people setting the launch date.

## Why the systems cannot be fixed on the fly

Many billing platforms deliberately make product and price records hard to change after they have been used. Stripe's guide to [managing products and prices](https://docs.stripe.com/products-prices/manage-prices) notes that once a price is created, its currency, amount and recurring properties cannot be changed through the API; the recommended approach is to create a new price and archive the old one. Prices that have been used cannot be deleted, only archived, and existing subscriptions on an archived price stay active until cancelled. A product launched with a hurried price therefore leaves a trail: early customers on one price record, later customers on another, and reports that have to combine them.

Invoices are similarly fixed once issued. In South Africa, SARS's guidance on [tax invoices](https://www.sars.gov.za/businesses-and-employers/tax-invoices/) lists what a valid tax invoice must contain, including an accurate description of the goods or services, the quantity or volume, and the value, tax and total consideration. It also states that a tax invoice must be issued within 21 days of the supply. A product that cannot be described and priced in the invoicing system when it is first sold puts both of those requirements under pressure.

Revenue treatment adds a further layer. The [IFRS 15 standard on revenue from contracts with customers](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/) sets out a five-step model that includes identifying the distinct promises in a contract and allocating the price to each. A bundle of setup work, a subscription and support may contain several such promises. If nobody has worked that out before launch, finance has to do it retrospectively, customer by customer.

## Who owns this, and why international expansion makes it urgent

Revenue operations or sales operations usually feels the problem first, because quotes and orders cannot be completed cleanly. The budget sits with the chief revenue officer, financial director or chief operating officer, who also owns the launch decision.

Launching in a new country multiplies every gap: a new currency, possibly a new invoicing entity, different tax rules and payment methods. A product that was improvised in one market will be improvised again in each new one, in a different way.

## What it costs

The costs are predictable even when they are not measured. Invoices go out late, so cash comes in late. Manual invoices carry errors that customers query, which delays payment further. Early customers end up on non-standard prices and terms that someone has to manage for the life of the contract. Management reports cannot show whether the new product is succeeding because its sales are spread across generic codes. Related patterns are covered in [new SKUs going on sale before every system has the product data](/discovery/launching-a-new-sku-before-every-system-knows-it-exists/) and [one-off implementation fees forgotten during billing setup](/discovery/why-one-off-implementation-fees-never-reach-the-first-invoice/).

## Root cause: no operational readiness gate

The underlying problem is not carelessness. It is that the launch decision has no gate that asks whether the product can be sold end to end. Commercial readiness is checked; operational readiness is assumed. Because each system owner only sees their part, nobody is positioned to say "not yet".

## A practical intervention

Add a short quote-to-cash readiness check to every launch, owned by revenue operations and signed off by finance:

1. **Product record.** The product exists with the same code in the CRM, quoting tool, invoicing system and any ERP.
2. **Price record.** The approved prices, discounts and currencies are loaded and tested. Old prices are archived, not edited.
3. **Billing rule.** Someone has invoiced a test order and checked that the invoice meets tax invoice requirements and reads clearly to a customer.
4. **Revenue treatment.** Finance has confirmed how the bundle is split for revenue recognition.
5. **Reporting.** The product appears under its own name in the sales and revenue reports.

The fastest way to run the check is an end-to-end test sale before launch: quote, order, invoice, payment, credit note and report, all on the real systems. Anything that requires a workaround is a launch blocker or a known, owned exception. The broader principle is described in [how to stop sales-to-delivery handoffs from breaking](/insights/how-to-stop-sales-to-delivery-handoffs-from-breaking/).

## Diagnostic questions

- For your last launch, how many days passed between the first signed customer and the first correct invoice?
- Who signs off that a new product can be invoiced before it is announced?
- Can your management report show revenue for a product launched in the last six months as its own line?
- How many customers are still on prices that were created by hand at launch?

## What good looks like

A launch date is set only after a test sale has gone through every system. The first customer receives a correct invoice on time. Finance knows how revenue from the new product is recognised before it is earned. Entering a new market reuses the same checklist with the local tax and currency steps added.

## Where Mellorca fits

Mellorca helps businesses map the quote-to-cash path for a new product, set up product and price records consistently across connected systems, and run the end-to-end test before launch, so that commercial and operational readiness are checked together.

## Practical next actions

1. Pick your most recent product launch and trace the first three sales from quote to cash, noting every manual step and delay.
2. Write a one-page quote-to-cash readiness checklist covering product record, price, billing rule, tax, revenue treatment and reporting.
3. Name an owner for each checklist item and make finance sign-off a condition of the launch date.
4. Require an end-to-end test sale on live systems before any announcement.
5. Review prices and product codes created by hand during past launches and consolidate them onto standard records.
6. Add local currency, tax and invoicing-entity checks to the list before launching in any new country.

## Method note

This article describes a common pattern; it does not cite a measured launch failure rate. Revenue recognition and VAT treatment depend on the specific contract and should be confirmed with your accountant or tax adviser.
