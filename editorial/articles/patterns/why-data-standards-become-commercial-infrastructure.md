---
hub: patterns
record_id: PAT-244
slug: why-data-standards-become-commercial-infrastructure
title: Why Data Standards Become Commercial Infrastructure
description: Once you trade with retailers, distributors and marketplaces through systems, how you name, code and measure products decides how fast you can sell. Without agreed standards, every new channel means rebuilding the data by hand.
lead: Once you trade with retailers, distributors and marketplaces through systems, how you name, code and measure products decides how fast you can sell. Without agreed standards, every new channel means rebuilding the data by hand.
category: Data Quality, Ownership & Governance
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Data Quality, Ownership & Governance
pattern_family: Data Quality, Ownership & Governance
observable_condition: Listing products, onboarding customers or joining new sales channels takes weeks because each request requires product and customer data to be rebuilt by hand.
primary_identification: Missing data standards: no single identifier, naming convention, unit of measure or shared list for core records, so every external exchange needs manual translation.
commercial_value_dimensions: Revenue, speed to market, automation readiness and margin
sources:
  - Barcodes - GS1 | https://gs1za.org/barcodes/
  - Solutions GDSN Page - GS1 | https://gs1za.org/solutions/gdsn-page/
  - Create a choice column - Power Apps | https://learn.microsoft.com/en-us/power-apps/maker/data-platform/custom-picklists
related:
  - Why Businesses Need Data Ownership Before More Dashboards | /patterns/why-businesses-need-data-ownership-before-more-dashboards/
  - Why Integration Can Spread Bad Data Faster | /patterns/why-integration-can-spread-bad-data-faster/
  - When nobody owns the definition of a business metric | /patterns/when-nobody-owns-the-definition-of-a-business-metric/
summary: Once you trade with retailers, distributors and marketplaces through systems, how you name, code and measure products decides how fast you can sell. Without agreed standards, every new channel means rebuilding the data by hand.
layout: plain
---
## Observable condition

A sauce and condiment producer on the East Rand with about fifty-five staff has grown from farmers' markets to supplying two regional grocery chains and an online marketplace. Each new customer asked for a product listing in its own template. Each time, someone in the office built the spreadsheet from scratch, pulling pack sizes from the production sheet, weights from the label artwork, and descriptions from memory.

The same 500 ml chilli sauce now appears as "Chilli Sauce 500ml", "CHILLI SCE 0.5L" and "Hot Chilli 500 ml Bottle" across the business's own systems and its customers' systems. Case quantities differ between the price list and the warehouse system. When a chain asked for a new listing with dimensions and shelf-life data for every product, it took three weeks to assemble, and two items were later rejected for inconsistent measurements.

The products are good. Describing them consistently has become the bottleneck.

## Realisation

The realisation is that data standards are not an internal tidiness exercise. Once a business trades with other businesses through systems, the way it identifies and describes its products, customers and transactions becomes part of what it sells. Buyers, distributors and marketplaces can only work with data they can read, match and trust.

Without agreed standards, every new customer, channel or system needs its own translation, built by hand. Growth multiplies that work rather than spreading its cost.

**Realisation prompt:** choose one of your best-selling products and look it up in every system you and your customers use. Count how many different names, codes and pack descriptions it has.

## Identification

This is a pattern of missing data standards limiting commercial reach. The visible symptom is the effort needed to list products, onboard customers or join new channels. The common assumption is that each customer's requirements are unreasonable or unique. The structural cause is that the business never agreed its own standard way of identifying and describing core records, so every external request starts from scattered, inconsistent sources.

It complements [when nobody knows which system holds the correct data](/patterns/when-nobody-knows-which-system-holds-the-correct-data/), which deals with deciding which internal system is authoritative. This pattern is about agreeing the shape and language of the data itself, so that it can be shared outside the business without rework.

## Diagnosis

- **No single identifier per item.** Products, variants and pack sizes do not each have one unique code that every system and partner uses.
- **Units and measures vary.** Weights, volumes, dimensions and case quantities are recorded in different units or formats in different places.
- **Descriptions are improvised.** Naming follows whoever created the record, with no agreed order of brand, product, variant and size.
- **Standard lists are local.** Categories, regions and statuses are defined separately in each system rather than shared.
- **Customer templates drive the data.** The business shapes its data to each request instead of keeping one standard and mapping from it.

## Commercial impact

The commercial value at stake is revenue, speed to market, automation readiness and margin.

Revenue is delayed when listings, onboarding and catalogue updates take weeks. A product that cannot be listed cannot be ordered.

Speed suffers with every new channel. Each marketplace, distributor or customer portal needs its own manual translation, so expansion is gated by office capacity rather than demand.

Automation becomes difficult. Electronic orders, invoices and stock feeds rely on both sides recognising the same item and the same quantity. Inconsistent codes and units mean every automated exchange needs exceptions handled by hand.

Margin erodes through errors: wrong case quantities on orders, rejected deliveries, chargebacks for incorrect product data and time spent resolving disputes.

## Common misidentification

The usual misreading is that the business needs a better spreadsheet or a dedicated person to handle customer listings. That adds capacity but keeps the translation work manual.

A second is to assume standards are only for large manufacturers. Small suppliers often gain the most, because they cannot afford to rebuild their data for each new buyer.

A third is to adopt a customer's format as the internal standard. The next customer will want something different.

## Possibility

The possibility is a business that keeps one standard description of its core records and maps that outwards, rather than rebuilding data for each request. For products, recognised external standards already exist. [GS1 South Africa's barcode guidance](https://gs1za.org/barcodes/) explains that each variation of each product a business sells requires its own unique barcode number, which gives every item one identifier that trading partners can recognise. For sharing richer product information, GS1 South Africa describes the [Global Data Synchronisation Network](https://gs1za.org/solutions/gdsn-page/), through which product content is uploaded, maintained and shared so that trading partners have access to current, complete information.

Internally, the same principle applies to shared lists. Microsoft's documentation on [choice columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/custom-picklists) describes defining a set of values globally so that other columns can reuse them, rather than each table keeping its own version. Whatever the platform, one agreed list beats several local ones.

## Intervention

Start with the records that cross the business boundary most: products for suppliers, customers for service businesses, jobs or projects for contractors.

Agree the identifier, the naming order, the units of measure and the mandatory attributes for each. Write them down in a one-page standard. Clean the current records against it, beginning with the items that sell most.

Make one system the home of that standard and generate customer templates and channel feeds from it. When a new customer asks for data, the work becomes mapping, not rebuilding.

## Practical next actions

1. Choose the record type your customers or partners ask about most, usually products.
2. Write a one-page standard covering the identifier, naming order, units of measure and required attributes.
3. Check whether a recognised external standard applies to your sector, such as GS1 identifiers for retail products.
4. Clean your top-selling items against the standard first and record them in one master system.
5. Build each customer template or channel feed from the master record rather than from scratch.
6. Assign an owner who approves new items and changes to the standard.

## Common questions

### Are data standards only relevant to retail suppliers?

No. Any business that exchanges information with customers, suppliers or partners through systems benefits. Service firms, contractors and distributors all have core records that others need to read consistently.

### Do we have to clean all our records at once?

No. Start with the records that drive most of your revenue or most of your external requests. The standard then applies to every new record, and older ones can be cleaned as they are used.

### Who should own the standard?

Someone close to the commercial use of the data, such as a sales operations or product manager. They need authority to approve new records and to say no to local variations.

## Diagnostic questions

- How long does it take to list a new product with a new customer or channel?
- Does each product variant and pack size have one code used everywhere?
- Are units of measure consistent between your price list, warehouse and invoices?
- How many of your shared lists, such as categories or regions, exist separately in more than one system?
- Have any customers rejected listings or deliveries because of inconsistent data?

## Bottom line

When a business trades through systems, the way it identifies and describes its records becomes infrastructure, as real as its warehouse or its website. Agreeing standards once, and mapping outwards from them, turns every new customer or channel from a data project into a routine step.

## Article summary

If listing products, onboarding customers or joining new channels keeps taking weeks of spreadsheet work, the constraint is likely the absence of agreed data standards. One identifier, consistent units and a single master record speed up revenue, make electronic trading practical and reduce costly errors. Our page on [inventory and order operations](/topics/inventory-and-order-operations/) and our [digital systems architecture and roadmap](/services/digital-systems-architecture-roadmap/) service explain how we approach this. If this sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about the data your customers depend on.
