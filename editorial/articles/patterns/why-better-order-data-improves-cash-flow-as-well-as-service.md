---
hub: patterns
record_id: PAT-425
slug: why-better-order-data-improves-cash-flow-as-well-as-service
title: Why Better Order Data Improves Cash Flow as Well as Service
description: Invoices are rejected for a missing purchase order number, disputed for quantities never delivered and sent to closed branches. The delay in payment was created when the order was captured.
lead: Invoices are rejected for a missing purchase order number, disputed for quantities never delivered and sent to closed branches. The delay in payment was created when the order was captured.
category: Orders, Fulfilment & Logistics
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: Orders, Fulfilment & Logistics
pattern_family: Orders, Fulfilment & Logistics
observable_condition: Customers reject or query invoices for missing purchase order numbers, quantities not delivered or outdated addresses; corrections and reissued invoices push payment out by weeks.
primary_identification: Order capture that does not enforce the data invoicing and customer approval need, so errors created at entry become disputed invoices and service failures.
commercial_value_dimensions: Cash flow, debtors days, working capital, administrative cost and customer experience
sources:
  - https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-invoice-sales | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-invoice-sales
  - https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-sell-products | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-sell-products
  - https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances
summary: Invoices are rejected for a missing purchase order number, disputed for quantities never delivered and sent to closed branches. The delay in payment was created when the order was captured.
layout: plain
---
## Observable condition

A Gqeberha manufacturer of packaging supplies sells to retailers and food producers on thirty-day terms. Its orders arrive by email, often as a customer purchase order attached to a short message. The sales administrator types them into the accounting system, sometimes without the customer's order number, sometimes with a delivery address copied from last month, sometimes with the full quantity even though only part will ship this week.

The consequences appear weeks later. A retailer's accounts payable team rejects an invoice because it has no matching purchase order number. Another customer disputes an invoice for the full quantity when only two thirds was delivered. A third pays late because the invoice went to a branch that closed. Each problem is fixed by a phone call, a credit note and a reissued invoice, and each fix resets the payment clock.

## Realisation

The realisation is that cash flow problems often begin at order capture, not at collection. An invoice is only as good as the order data behind it. If the order lacks the customer's reference, records the wrong quantity or carries an outdated address, the invoice inherits the error, and the customer has a legitimate reason not to pay it yet.

The same order data drives service. The wrong address delays delivery; the wrong quantity creates a short shipment; a missing reference makes the customer's receiving team unsure what arrived. Fixing order data improves service and cash flow together because both depend on the same record.

**Realisation prompt:** of the invoices your customers queried last quarter, how many traced back to something captured incorrectly or incompletely when the order was taken?

## Identification

This is a pattern of incomplete or inaccurate order data that surfaces as slow payment. The symptoms are invoices rejected or queried for missing references, disputes about delivered quantities, credit notes and reissued invoices, debtors days that drift upward without any change in customer quality, and collections staff spending their time on corrections rather than follow-up. The common assumption is that customers are slow payers. The structural cause is that order capture does not enforce the data that invoicing and the customer's own approval process require.

It sits close to the live patterns on [wrong invoices being an operations problem](/patterns/why-wrong-invoices-are-usually-an-operations-problem-not-a-billing-one/) and [the operational causes of slow cash conversion](/patterns/the-operational-causes-of-slow-cash-conversion/). This article narrows the focus to the order record itself: which fields matter, why they go wrong and how to make them right first time.

## Diagnosis

- **Customer references are optional.** The system allows an order to be saved and invoiced without the customer's purchase order number, which many larger customers need to approve payment.
- **Quantities are not tied to shipments.** Invoices are raised for what was ordered rather than what was delivered, so partial deliveries produce disputed invoices.
- **Customer master data is stale.** Billing contacts, branch addresses and payment terms are copied forward instead of maintained.
- **Orders are retyped.** Each manual transfer from email to system is a chance to drop or change a field.
- **Corrections are not traced back.** Disputes are fixed one by one, and nobody counts which order fields caused them.

Business software can enforce much of this at capture. Microsoft's guidance on [invoicing sales in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-invoice-sales) describes the external document number, the field for the customer's own order number, and a setting that makes it mandatory so an invoice cannot be posted without it. The guidance on [creating sales orders](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-sell-products) explains that posting a sales order creates a shipment and an invoice, that quantities to ship and to invoice can be set separately, and that an invoice cannot be created from the sales order for something that has not shipped. Microsoft's page on [collecting outstanding balances](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances) describes statements, reminder levels and automated reminders, which work well only when the underlying invoices are correct and undisputed.

## Commercial impact

The commercial value at stake is cash flow, working capital, administrative cost and customer experience.

Every rejected or disputed invoice delays payment by at least the time it takes to notice, correct and resend it, and often by a full payment cycle if the customer pays on fixed runs. For a business on thirty-day terms, a single correction can turn a thirty-day debtor into a sixty-day one.

Corrections consume finance and sales time. Credit notes, reissued invoices and phone calls are work that adds no value and displaces collections follow-up.

Inaccurate order data also affects service: wrong addresses delay deliveries, wrong quantities produce short shipments, and customers who keep finding errors begin to see the supplier as difficult to deal with. For trade customers with formal supplier reviews, invoice accuracy is often part of the score.

## Common misidentification

The most common misreading is that collections need to be more aggressive. Chasing harder does not help when the customer is holding the invoice for a legitimate reason.

Another is to blame the accounting team for invoice errors. The accounting team usually invoices exactly what the order says. The error was created upstream.

A third is to assume this is an accounting system problem. Most systems can enforce references and invoice from shipments already; the settings are simply not used, or orders bypass them.

## Possibility

In a better state, an order cannot be confirmed without the customer reference, a verified billing contact and the current delivery address. Orders arriving as documents are captured once, ideally imported rather than retyped. Invoices are raised from what was shipped, with the customer's reference printed on them. Disputes are logged with their cause, and the causes are reviewed monthly so that the same error is not made twice. Collections staff spend their time following up on correct invoices, and customers' accounts payable teams can approve payments without query.

## Intervention

Start with evidence. Take the last three months of disputed, rejected or reissued invoices and record the cause of each. Group them by order field: missing reference, wrong quantity, wrong address, wrong price, wrong contact. The largest groups show which controls to add first. The [finance and revenue operations](/topics/finance-and-revenue-operations/) topic page collects related patterns, and our [systems implementation and integration service](/services/systems-implementation-integration/) helps businesses configure order capture and invoicing so that the data is right before the invoice is raised.

## Practical next actions

1. **Analyse three months of disputes.** Record the order field behind each rejected, queried or reissued invoice.
2. **Make the customer reference mandatory.** Configure your system so orders for reference-dependent customers cannot be invoiced without it.
3. **Invoice from shipments.** Raise invoices for quantities delivered, not quantities ordered, when deliveries are partial.
4. **Clean the customer master.** Verify billing contacts, branch addresses and terms for your largest customers first.
5. **Reduce retyping.** Import orders from web, EDI or structured documents where possible instead of keying them.
6. **Track debtors days and dispute counts.** Review both monthly to confirm the changes are working.

## Common questions

### Why do some customers refuse to pay invoices without their purchase order number?

Many larger organisations match supplier invoices to their own approved purchase orders before releasing payment. Without the number, their accounts team cannot match the invoice, so it waits or is returned.

### Will mandatory fields slow down order capture?

Slightly, at first. The time spent capturing a reference once is far less than the time spent later correcting, reissuing and chasing an invoice that lacked it.

### Is this only relevant to businesses selling to large customers?

Large customers are usually the strictest, but wrong quantities and stale addresses delay payment from customers of any size. Better order data helps every account.

## Diagnostic questions

- Can an order in your system be invoiced without the customer's reference number?
- Do invoices reflect what was delivered or what was ordered?
- How many credit notes and reissued invoices did you create last month?
- When were billing contacts and addresses for your top customers last verified?
- Do you know which order fields cause most of your invoice disputes?

## Article summary

When order data is incomplete or inaccurate, invoices inherit the errors, customers hold payment for legitimate reasons and the same mistakes also delay deliveries. Enforcing customer references, invoicing from shipments, maintaining customer details and capturing orders once improves service and shortens the time it takes to get paid. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where the constraint sits and how Mellorca may be able to help.
