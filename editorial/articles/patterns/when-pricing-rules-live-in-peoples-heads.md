---
hub: patterns
record_id: PAT-171
slug: when-pricing-rules-live-in-peoples-heads
title: When Pricing Rules Live in People's Heads
description: Special prices, discounts and volume breaks are often known only to a few experienced salespeople. Here is what that does to margin and consistency, and how to turn it into recorded rules.
lead: Special prices, discounts and volume breaks are often known only to a few experienced salespeople. Here is what that does to margin and consistency, and how to turn it into recorded rules.
category: Finance, Billing & Cash Flow
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Finance, Billing & Cash Flow
pattern_family: Finance, Billing & Cash Flow
observable_condition: Experienced salespeople apply special prices, discounts and volume breaks from memory, so different staff quote the same customer different prices and invoices are corrected by hand.
primary_identification: Tacit pricing rules: customer-specific prices, discount bands, volume breaks and validity periods are agreed in conversation but never recorded as rules the system applies.
commercial_value_dimensions: Gross margin, price increase realisation, sales capacity, customer trust and consumer protection compliance
sources:
  - Record special sales prices and discounts - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-record-sales-price-discount-payment-agreements
  - Consumer Protection Act, 2008 (Act No. 68 of 2008) - 23. Disclosure of price of goods or services - Acts Online | https://www.acts.co.za/consumer-protection-act-2008/23_disclosure_of_price_of_goods_or_services
related:
  - Why Revenue Leakage Hides Inside Billing Exceptions | /patterns/why-revenue-leakage-hides-inside-billing-exceptions/
  - Why Finance Reporting Still Depends on Spreadsheet Consolidation | /patterns/why-finance-reporting-still-depends-on-spreadsheet-consolidation/
  - Signs Your Financial Process Depends Too Much on Handoffs | /patterns/signs-your-financial-process-depends-too-much-on-handoffs/
summary: Special prices, discounts and volume breaks are often known only to a few experienced salespeople. Here is what that does to margin and consistency, and how to turn it into recorded rules.
layout: plain
---
## Observable condition

A timber and hardware merchant in George serves walk-in homeowners, local builders and a handful of larger contractors. The price on the system is the list price. Almost nobody pays it.

The senior counter salesman knows that one builder gets eight percent off roof sheeting but not off cement, that another contractor was promised last year's price on decking until the project finishes, and that anyone buying a full truckload of treated poles gets a better rate. A newer salesperson quotes the same builder a different figure the following week. The builder phones the owner to complain, and the owner overrides the invoice by hand.

When the supplier increases prices, the list price is updated. The special arrangements are not, because nobody can say for certain what they all are.

## Realisation

The realisation is that the business's real pricing policy is not in its system. It is spread across a few experienced people's memories, old emails, WhatsApp messages and handwritten notes on quotes. The system holds a starting point; people supply the rules.

That means margin is decided at the counter, one sale at a time, by whoever happens to serve the customer. It also means the business cannot easily see what it is giving away, change its prices consistently, or train someone new without months of shadowing.

**Realisation prompt:** ask two of your salespeople to quote the same customer for the same basket of products, separately. How close are the answers?

## Identification

This is a pattern of tacit pricing rules. The visible symptom is inconsistent quotes and frequent manual overrides. The common assumption is that experienced salespeople need flexibility to look after good customers. The structural cause is that customer-specific prices, discount bands, volume breaks and validity periods are agreed in conversation but never recorded as rules the system applies.

It overlaps with [when quote creation becomes a sales bottleneck](/patterns/when-quote-creation-becomes-a-sales-bottleneck/), which focuses on the time it takes to produce a quote. This pattern is about where the pricing logic lives and what that does to margin and consistency.

## Diagnosis

- **Agreements are verbal.** Special prices are promised in meetings or on the phone and never captured as a customer price agreement.
- **No validity dates.** Temporary prices for a project or promotion have no end date, so they continue indefinitely.
- **Discount authority is unclear.** Anyone can give a discount, and nobody knows the limit for each role.
- **Overrides are not recorded.** Manual price changes on invoices leave no reason, so the business cannot tell a correction from a concession.
- **Price changes are partial.** List prices are updated when costs rise, but customer-specific prices are not reviewed.

## Commercial impact

The commercial value at stake is margin, revenue consistency, sales capacity and customer trust.

Margin erodes quietly. Discounts given out of habit and expired project prices that keep running reduce gross profit without any decision being made.

Price increases fail to land. When costs rise and only list prices move, the customers on special terms, often the largest, keep buying at old prices.

Customers lose trust. A builder who is quoted different prices by different staff starts negotiating every order, which takes time and pushes prices down.

Key-person risk grows. When the salesperson who holds the arrangements is away or leaves, the business loses its pricing memory.

There is also a consumer protection angle for businesses that sell to the public. [Section 23 of the Consumer Protection Act](https://www.acts.co.za/consumer-protection-act-2008/23_disclosure_of_price_of_goods_or_services) provides that a supplier must not require a consumer to pay more than the displayed price, and where more than one price is shown, the consumer cannot be charged more than the lowest. Inconsistent prices across shelves, catalogues and quotes are therefore a compliance issue as well as a margin issue.

## Common misidentification

The first misreading is that the salespeople are too generous. Usually they are applying rules they were given verbally, as best they remember them.

The second is to remove all flexibility. Customer-specific pricing is often commercially sensible; the problem is that it is invisible.

The third is to treat it as a system configuration task alone. The business first has to decide what its pricing rules are.

## Possibility

The possibility is a business where every special price, discount band and volume break is recorded against the customer or customer group with a start and end date, discount limits are set by role, and the system applies the right price automatically on quotes and invoices.

Most accounting and sales systems support this. [Microsoft's documentation on recording special sales prices and discounts in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-record-sales-price-discount-payment-agreements) describes price agreements by customer or customer group, minimum quantities and validity dates, line and invoice discounts, and a best price calculation that applies the lowest valid price on each sales document. It also describes bulk updating prices by an adjustment factor, which is how a cost increase can be applied to special prices as well as list prices.

## Intervention

Start by collecting what exists. Ask each salesperson to list the special arrangements they apply, and compare that list with the overrides on recent invoices.

Decide which arrangements to keep, which to end and which should become standard price groups, for example trade, contractor and project pricing. Give every customer-specific price an end date or a review date.

Record the agreed prices in your system and set discount limits by role, with a simple approval for anything beyond the limit. Require a reason code for every manual override.

Finally, include special prices in every price review, so supplier increases are applied consistently across all customers.

## Practical next actions

1. List every special price and discount arrangement your salespeople apply from memory.
2. Compare that list with manual price overrides on the last three months of invoices.
3. Group customers into a small number of price groups where possible.
4. Record each agreed price in the system with a start date and an end or review date.
5. Set discount limits for each role and require a reason for any override.
6. Review special prices whenever list prices change.

## Common questions

### Will recording prices in the system remove our flexibility with good customers?

No. You can still give special prices; they are simply recorded with an owner and a date. Approved exceptions remain possible, and you can see what they cost.

### Where do we start if nobody knows all the arrangements?

Start with the invoices. Manual overrides over the last few months show which customers are receiving non-standard prices, and the salespeople can explain why.

### How often should special prices be reviewed?

At least whenever your supplier costs or list prices change, and when a project or agreement ends. An end date on each special price makes the review automatic.

## Diagnostic questions

- Could a new salesperson quote your top ten customers correctly on their first day?
- How many invoices last month had a price changed by hand, and why?
- When you last increased prices, did special customer prices move as well?
- Who is allowed to give a discount, and up to what level?

## Bottom line

When pricing rules live in people's heads, margin is decided at the counter and changes with whoever serves the customer. Capturing agreements as recorded rules with dates and limits protects margin, makes price changes stick and lets new staff quote with confidence. This is part of [finance and revenue operations](/topics/finance-and-revenue-operations/), and configuring the rules and approvals is typical [business automation](/services/business-automation/) work.

## Article summary

If different staff quote the same customer different prices, or invoices are regularly corrected by hand, your pricing policy probably lives in memory rather than in your systems. Making the rules visible protects margin and reduces the dependency on a few experienced people. [Explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how pricing decisions are made in your business.
