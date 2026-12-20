---
hub: patterns
record_id: PAT-170
slug: the-operational-causes-of-slow-cash-conversion
title: The Operational Causes of Slow Cash Conversion
description: Cash often arrives far later than payment terms suggest, and the cause is usually upstream of collections. Here is how order capture, delivery proof and invoice accuracy slow cash, and how to fix them.
lead: Cash often arrives far later than payment terms suggest, and the cause is usually upstream of collections. Here is how order capture, delivery proof and invoice accuracy slow cash, and how to fix them.
category: Finance, Billing & Cash Flow
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Finance, Billing & Cash Flow
pattern_family: Finance, Billing & Cash Flow
observable_condition: Cash arrives well after agreed payment terms because orders lack customer references, delivery notes come back slowly, invoices are rejected and queries move between departments without an owner.
primary_identification: Operational drag on cash conversion: order capture, delivery proof, invoicing and query handling are not designed to produce a payable invoice quickly and correctly the first time.
commercial_value_dimensions: Cash flow, working capital and financing cost, finance capacity and customer relationships
sources:
  - Tax Invoices - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/government/tax-invoices/
  - Collect outstanding balances - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances
related:
  - Why Credit Notes Often Reveal Broken Processes | /patterns/why-credit-notes-often-reveal-broken-processes/
  - Why does sending an invoice require so much work? | /patterns/why-sending-an-invoice-requires-so-much-work/
  - When Finance Has to Ask Operations What Happened | /patterns/when-finance-has-to-ask-operations-what-happened/
summary: Cash often arrives far later than payment terms suggest, and the cause is usually upstream of collections. Here is how order capture, delivery proof and invoice accuracy slow cash, and how to fix them.
layout: plain
---
## Observable condition

An engineering components manufacturer in Gqeberha supplies brackets and machined parts to larger manufacturers in the automotive supply chain. Its customers pay on agreed terms, and on paper the terms are reasonable. Yet the owner keeps noticing that cash arrives far later than the terms suggest, and the overdraft is used more each year even as sales grow.

When the finance manager traces a sample of orders, the delay is not where she expected. Customers are not refusing to pay. A delivery leaves without the customer's purchase order number on the paperwork. The signed delivery note sits in a driver's cab for a week. The invoice goes out with the wrong quantity because a partial delivery was not recorded. The customer's accounts payable team rejects it, and the corrected invoice starts the payment clock again.

Each step costs a few days. Together they turn thirty-day terms into something much longer.

## Realisation

The realisation is that slow cash conversion is mostly built before the invoice is sent. The time between doing the work and receiving the money is made up of operational steps: capturing the order correctly, delivering, proving delivery, invoicing accurately and resolving queries. Collections can only start once all of those are done.

A business that only measures debtor days sees the end result and blames the customer or the debtors clerk. The causes sit upstream, in operations.

**Realisation prompt:** take five recent orders and record the date of each step from order to payment. Where did the days actually go?

## Identification

This is a pattern of operational drag on cash conversion. The visible symptom is cash arriving later than payment terms suggest. The common assumption is that customers are slow payers and collections need to be tougher. The structural cause is that order capture, delivery proof, invoicing and query handling are not designed to move work to a payable invoice quickly and correctly the first time.

It complements [when cash collection depends on someone remembering to follow up](/patterns/when-cash-collection-depends-on-someone-remembering-to-follow-up/), which looks at the collection step itself. This pattern looks at everything that happens before collection can begin.

## Diagnosis

- **Orders are captured incompletely.** Customer order numbers, delivery addresses or agreed prices are missing, and later block payment.
- **Proof of delivery travels slowly.** Signed delivery notes come back to the office on paper, days after the goods arrived.
- **Invoicing waits for paperwork.** Invoices are prepared in batches when documents arrive rather than when delivery happens.
- **Invoices fail the customer's checks.** Quantities, prices or references do not match what the customer's system expects, so the invoice is rejected or held.
- **Queries have no owner.** When a customer disputes a line, the query moves between sales, dispatch and finance without anyone driving it to resolution.

## Commercial impact

The commercial value at stake is cash flow, financing cost, finance capacity and customer relationships.

Working capital is tied up. Every extra day between delivery and payment is a day the business funds its customer, often with an overdraft.

Growth becomes harder to fund. A business that converts sales to cash slowly needs more working capital for every rand of additional sales.

Finance time is diverted. Staff spend their days correcting and reissuing invoices and chasing documents instead of managing credit.

Compliance and relationships suffer. In South Africa, [SARS guidance on tax invoices](https://www.sars.gov.za/businesses-and-employers/government/tax-invoices/) requires a VAT vendor to issue a tax invoice within 21 days of the supply and lists the details it must contain, including a description, quantity and value of the supply. Invoices that are late or incomplete create problems for the customer as well as for the supplier.

## Common misidentification

The first misreading is that the answer is harder collections. Chasing a customer for an invoice their system has rejected damages the relationship and does not speed payment.

The second is to shorten payment terms. Terms matter, but they apply only once a valid invoice is in the customer's hands.

The third is to treat it as a finance problem alone. Most of the delays start in sales order capture and dispatch.

## Possibility

The possibility is an order-to-cash flow where each order carries the customer's reference from the start, delivery is confirmed electronically on the day it happens, the invoice is created from the confirmed delivery without retyping, and any query is logged with an owner and a target date.

Collections then become a smaller, more focused job. [Microsoft's guidance on collecting outstanding balances in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances) describes statements, reminder levels with grace periods and finance charge memos, and notes that creating and issuing reminders can be automated. Those tools work well when the underlying invoices are correct and on time; they cannot make up for invoices that were never payable.

## Intervention

Map the order-to-cash steps for your business and measure the elapsed time at each one using a sample of recent orders. The longest gaps tell you where to start.

Make the customer's order number and agreed price required fields when an order is captured. If the customer will not pay without a reference, the order should not proceed without one.

Capture proof of delivery on the day, with a photo or electronic signature, and send it straight to the invoicing step. Invoice from confirmed delivery, not from paperwork that arrives later.

Track invoice rejections and disputes by cause, and give each open query a named owner. Fix the most common causes at source rather than one invoice at a time.

## Practical next actions

1. Trace ten recent orders from order to cash and record the date of every step.
2. Make customer order numbers and agreed prices mandatory at order capture.
3. Switch from paper delivery notes to same-day electronic proof of delivery.
4. Invoice from confirmed delivery data rather than retyping from documents.
5. Keep a log of rejected or disputed invoices by cause and review it monthly.
6. Give every customer query a named owner and a target resolution date.

## Common questions

### What is cash conversion in simple terms?

It is how long it takes for the money you spend on delivering work to come back as cash from customers. The shorter the cycle, the less working capital the business needs.

### Why do customers reject invoices that look correct to us?

Larger customers usually match invoices against their own purchase order and goods received records. If the reference, quantity or price differs, the invoice is held until someone resolves it.

### Should we start with collections or with operations?

Measure first. If most of the delay sits before the invoice is accepted, effort on collections will have limited effect until the upstream steps improve.

## Diagnostic questions

- How many days pass between delivery and invoice on a typical order?
- What share of invoices are rejected or queried by customers, and why?
- Who owns a customer query from the moment it arrives until it is resolved?
- Does your sales team know which order details customers need before they pay?

## Bottom line

Slow cash conversion is often blamed on customers, but much of it is built inside the business between the order and an accepted invoice. Measure each step, capture what customers need at the start, prove delivery on the day and invoice from it. Cash then follows the terms you agreed. This sits within [finance and revenue operations](/topics/finance-and-revenue-operations/), and redesigning the steps is the kind of work covered by [digital operations improvement](/services/digital-operations-improvement/).

## Article summary

If cash arrives well after your payment terms, the delay may be in order capture, delivery proof and invoice accuracy rather than in collections. Fixing those steps releases working capital without changing a single customer agreement. [Explore our solutions](/solutions/) or [start a conversation](/contact/) so we can trace where the days go in your order-to-cash cycle.
