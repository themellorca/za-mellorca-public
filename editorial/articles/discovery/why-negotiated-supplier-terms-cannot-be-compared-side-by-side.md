---
hub: discovery
record_id: DISC-067
slug: why-negotiated-supplier-terms-cannot-be-compared-side-by-side
title: Why negotiated supplier terms cannot be compared side by side
description: Prices, discounts and payment days are negotiated carefully and then filed as documents. How to turn supplier terms into comparable records before the next consolidation or price review.
lead: Prices, discounts and payment days are negotiated carefully and then filed as documents. How to turn supplier terms into comparable records before the next consolidation or price review.
category: Contracts & Obligation Management
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Contracts & Obligation Management
problem_domain: Contracts & Obligation Management
problem_owner: Commercial or procurement manager, supported by legal or a contracts administrator
budget_owner: Financial director or COO
sources:
  - Record special purchase prices and discounts - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-how-record-purchase-price-discount-payment-agreements
  - Purchase agreements - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-agreements
  - Contract data extraction – Document Intelligence - Foundry Tools | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/contract
related:
  - Supplier insurance and compliance papers tracked by hand expire without anyone noticing | /discovery/supplier-insurance-and-compliance-documents-expire-when-tracked-by-hand/
  - Contract amendments filed apart from the agreement they change | /discovery/contract-amendments-filed-apart-from-the-agreement-they-change/
  - Why the non-standard clauses you agreed to vanish after signature | /discovery/why-the-non-standard-clauses-you-agreed-to-vanish-after-signature/
summary: Prices, discounts and payment days are negotiated carefully and then filed as documents. How to turn supplier terms into comparable records before the next consolidation or price review.
layout: plain
---
A distribution business in Durban buys packaging from four suppliers. The operations director wants to consolidate to two. She asks a simple question: which supplier gives us the best overall terms? The answer takes three weeks. One supplier's price list is in an email attachment from last year. Another negotiated a volume discount that only applies above a monthly threshold, recorded in a signed letter. A third offers 60-day payment terms but charges for delivery, which is buried in a schedule to the master agreement. The fourth has a price escalation clause tied to an index nobody tracks. Every number exists. None of them can be compared without someone reading every document again.

This is a common position for growing businesses. Terms are negotiated carefully, signed, and then stored as documents. They are never turned into data that can be lined up side by side.

## What the buyer is really asking

When a commercial team says it cannot compare supplier terms, it usually means one of three things. It cannot see unit prices on a like-for-like basis because units, pack sizes or currencies differ. It cannot see the conditions attached to those prices, such as minimum quantities, rebates, validity dates and escalation clauses. Or it cannot see the non-price terms that change total cost, such as payment days, delivery charges, warranty periods and service levels. A real comparison needs all three.

## How business systems expect terms to be held

Finance and procurement systems are designed to hold negotiated terms as structured records rather than as text. Microsoft's Business Central documentation on [recording special purchase prices and discounts](https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-how-record-purchase-price-discount-payment-agreements) describes vendor prices that apply for a combination of vendor, item, minimum quantity, unit of measure and start and end date, plus line discounts and invoice discounts that apply above a minimum amount. Once recorded, the system calculates the best applicable price on each purchase document. The point is not the product. It is that prices, quantities and validity dates become fields that can be filtered and compared.

Larger systems go further. The Dynamics 365 Supply Chain Management page on [purchase agreements](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-agreements) describes contracts that commit the buyer to a quantity or value over time in exchange for special prices, with a validity period, fulfilment tracking that shows how much of the commitment remains, and version history each time the agreement is confirmed. When a purchase order is linked to an agreement, the agreement's payment and delivery terms are copied onto it. A buyer with this in place can see not only the agreed price but whether the volume that earns it is actually being bought.

Most small and mid-sized businesses do not run these features fully, and many do not need to. But the structure they assume is useful on its own: one record per supplier agreement, with the same fields for every supplier.

## Getting terms out of documents

The hard part is usually the backlog of signed agreements. Document extraction tools can help with the first pass. Microsoft's [contract data extraction model](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/contract) analyses contracts, including scans and phone photos, and returns key fields such as parties, jurisdictions, contract ID and title as structured data. That covers the identity of each agreement, not the commercial detail, so pricing schedules and discount conditions still need a person to read and confirm them. Treat any automated extraction as a draft for review, not as the record.

## Who owns this and when it matters

The day-to-day owner is the commercial or procurement manager, often working with legal or a contracts administrator. The budget owner is typically the financial director or chief operating officer. The problem becomes urgent when the business decides to consolidate suppliers, renegotiate after a price increase, or respond to a cost-reduction target. At that point, the absence of comparable terms turns a negotiation into a research project.

## What it costs

The visible cost is time: senior people reading contracts instead of negotiating. The less visible cost is weaker decisions. A supplier with a lower headline price may be more expensive once delivery charges and shorter payment terms are included. Volume discounts that require a threshold may be missed because purchases are spread across several suppliers. Escalation clauses may be applied by suppliers without being checked. The pattern of hidden cost in supplier quoting is covered in [the hidden cost of chasing supplier quotes](/patterns/the-hidden-cost-of-collecting-supplier-quotes-by-email-and-phone/), and the related gap in measuring suppliers after award is described in [paying suppliers without measuring performance](/impact/supplier-performance-not-measured/).

## Root cause

Terms are captured in the format of the negotiation, not in a format the business can use later. Every supplier's agreement is structured differently, nobody defined a common set of fields, and agreed terms rarely reach the finance or purchasing system. The related article on [payment terms that never reach the finance system](/discovery/when-payment-terms-agreed-in-a-contract-never-reach-the-finance-system/) shows one consequence. Where the agreements themselves are scattered, start with [gathering signed agreements in one place](/discovery/why-signed-agreements-end-up-scattered-and-how-to-gather-them/).

## What good looks like

Every active supplier agreement for a category has a one-line summary in a shared register using the same fields: unit price and unit, currency, minimum quantity or commitment, discount and rebate conditions, validity dates, escalation clause and index, payment days, delivery terms, warranty or service level, and notice period. The register links to the signed document. Where the finance system supports supplier price agreements, the confirmed prices are loaded there as well, so purchase orders use them automatically and differences show up as exceptions. A comparison for a consolidation decision takes an afternoon, not three weeks.

## Questions to ask yourself

- For your largest spend category, can you list each supplier's current unit price, payment days and delivery charge on one page?
- Do you know which supplier discounts depend on volume, and whether you are meeting the threshold?
- Which agreements contain price escalation clauses, and who checks increases against them?
- Are negotiated prices loaded into your purchasing system, or typed onto each order?
- When an agreement is amended, does the summary change too?

## Where Mellorca fits

Mellorca helps commercial and finance teams design a common term summary, extract and confirm terms from existing agreements, and connect confirmed prices and payment terms to the purchasing and finance systems already in use. The result is a comparison that is ready when a decision needs it.

## Practical next actions

1. Choose one high-spend category with several suppliers and gather every current agreement, schedule and side letter for it.
2. Agree a short list of comparison fields covering price, conditions and non-price terms, and use the same list for every supplier.
3. Fill in one row per agreement, and have the person who negotiated it confirm the entries.
4. Normalise units, pack sizes and currencies so that prices can be compared on the same basis.
5. Load confirmed prices and payment terms into your purchasing or finance system where it supports supplier price records.
6. Make updating the summary part of the approval step for any new agreement or amendment.
