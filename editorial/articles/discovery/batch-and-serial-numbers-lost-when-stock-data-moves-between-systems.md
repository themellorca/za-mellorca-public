---
hub: discovery
record_id: DISC-115
slug: batch-and-serial-numbers-lost-when-stock-data-moves-between-systems
title: Batch and serial numbers get lost when stock data moves between systems
description: Batch and serial numbers are recorded at receiving but disappear or change as stock moves between warehouse, ERP and sales systems. Why traceability breaks at the interfaces, and how to keep it intact through a system replacement.
lead: Batch and serial numbers are recorded at receiving but disappear or change as stock moves between warehouse, ERP and sales systems. Why traceability breaks at the interfaces, and how to keep it intact through a system replacement.
category: Inventory & Order Operations
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Inventory & Order Operations
problem_domain: Inventory & Order Operations
problem_owner: Operations or supply chain manager
budget_owner: COO or CFO
sources:
  - Item and raw material tracing in inventory, production, and sales - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/trace-items-raw-materials-inventory-production-sales
  - Configure serial and batch numbers - Training | https://learn.microsoft.com/en-us/training/modules/configure-inventory-management-dyn365-supply-chain-mgmt/4-serial-batch-numbers
related:
  - Warehouse adjustments do not reach ecommerce systems quickly | /discovery/why-stock-corrections-in-the-warehouse-take-hours-to-reach-the-online-shop/
  - New SKUs go on sale before every system has the product data | /discovery/launching-a-new-sku-before-every-system-knows-it-exists/
  - Why a cancelled order keeps its stock locked away | /discovery/why-a-cancelled-order-keeps-its-stock-locked-away/
summary: Batch and serial numbers are recorded at receiving but disappear or change as stock moves between warehouse, ERP and sales systems. Why traceability breaks at the interfaces, and how to keep it intact through a system replacement.
layout: plain
---
A Cape Town distributor of veterinary medicines receives a supplier notice that one production batch may be contaminated. The warehouse system shows the batch was received and put away. The ERP shows the same quantity received but no batch number, because the interface only sends item and quantity. The online order system never had batch data at all. Finding which customers received the affected stock takes two people three days, working through picking slips and delivery notes by hand.

## The problem in plain language

Batch and serial numbers exist so that a business can answer two questions: where did this item come from, and where did it go? Answering them depends on the number travelling with every movement of the stock, from receiving through storage, picking, dispatch, returns and invoicing. In many businesses those movements are recorded in different systems: a warehouse management system, an ERP or accounting system, an online shop, a production system. If any interface between them drops, reformats or summarises the tracking number, the chain breaks. The data still exists in fragments, but no single system can trace a batch end to end.

## What the buyer is actually trying to solve

The operations or supply chain manager looking at this problem wants to be able to run a trace quickly and trust the result: given a batch or serial number, list where it is, what it was used in and which customers received it. The practical questions are which system should own tracking data, which transactions must carry it, and what has to be true of every interface for traceability to survive. When a system replacement is under way, there is an urgent extra question: how do we make sure the new design does not break it again?

## Evidence and system mechanism

### Tracing works only on transactions that carry the tracking number

Microsoft's documentation on [item and raw material tracing](https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/trace-items-raw-materials-inventory-production-sales) in Dynamics 365 Supply Chain Management explains that tracing follows historical inventory transactions based on an item number and a tracking dimension such as batch, vendor batch or serial number. It states plainly that an item can be traced only if a tracking dimension is assigned to it. It also notes limitations: the trace covers one legal entity at a time, does not cross companies in intercompany scenarios, and excludes some transaction types. The point applies to any system: tracing is only as complete as the transactions that recorded the number.

### Numbers must be assigned and kept consistently from receipt

Microsoft's training material on [configuring serial and batch numbers](https://learn.microsoft.com/en-us/training/modules/configure-inventory-management-dyn365-supply-chain-mgmt/4-serial-batch-numbers) describes batch numbers identifying groups of items and serial numbers identifying individual items, used on inventory transactions to identify what is received or delivered. It recommends continuing to use the numbers the vendor provides for chemical or medical items, so defective items can be traced and recalled through the supply chain, and explains that numbers can be assigned at different points, such as when an order is created or only on physical update. When two systems assign or capture numbers at different points, or one generates its own numbers while the other keeps the vendor's, the records will not line up.

## Why this becomes urgent

An ERP or warehouse management system replacement is the most common trigger. Migration projects often focus on items, quantities and values, and treat tracking dimensions as detail. Interfaces between the new system and remaining older ones are built to move stock levels, not lot histories. The gap appears at the first recall, customer complaint or regulatory inspection after go-live. Other triggers include a supplier recall notice, a warranty claim that requires proof of which serial number was sold, a new customer contract requiring lot-level traceability, and expansion into regulated products such as food, medicines or chemicals.

## Economic consequence

When traceability breaks, a recall that should be targeted becomes broad. The business may have to withdraw or quarantine far more stock than the affected batch because it cannot prove where the batch went. Staff spend days reconstructing movements from paper and exports. Customers and regulators lose confidence when the business cannot answer quickly. Warranty claims cannot be verified, so the business either pays claims it should not or disputes claims it cannot disprove. Expiry-dated stock is harder to rotate correctly, increasing write-offs. And every interface that drops tracking data creates reconciliation work, because the systems disagree about what is on hand by batch.

## Root cause

- **Interfaces designed for quantities.** Integrations send item and quantity, leaving batch, serial and expiry fields out of the message.
- **No single owner of tracking data.** Warehouse, ERP and sales systems each hold partial tracking information, and none is defined as authoritative.
- **Inconsistent number formats.** One system keeps the vendor's batch number, another generates its own, and nobody maintains the link.
- **Tracking set up per system, not per item.** An item is batch-controlled in one system and not in another.
- **Migration scope too narrow.** Opening balances are loaded by item and location without batch-level detail or history.

## What good looks like

One system is the record of truth for batch and serial data, and every other system either reads from it or sends complete tracking information back to it. Items that require tracking are configured the same way everywhere. Interfaces carry batch, serial and expiry fields for every stock movement, and fail visibly if those fields are missing for a tracked item. The vendor's batch number is retained alongside any internal number. A trace from receipt to customer runs in minutes and is tested regularly, not only when a recall arrives. In a replacement project, traceability is a named acceptance test before go-live.

This problem sits close to [sales and warehouse systems needing one product identifier](/discovery/why-sales-and-warehouse-systems-need-one-product-identifier/), [inventory numbers that disagree across systems](/discovery/why-inventory-numbers-disagree-across-systems/) and [returns that update finance but not sellable inventory](/discovery/returns-update-finance-but-not-sellable-inventory/). Here the focus is the tracking dimension that makes recalls and warranty checks possible.

## Diagnostic questions

- Given a batch number, how long does it take to list every customer who received it?
- Which of your systems record batch or serial numbers, and which interfaces between them carry those fields?
- Are tracked items configured the same way in every system?
- Do you keep the supplier's batch number, your own, or both?
- When did you last run a full trace as a test rather than in response to a problem?

## Practical next actions

1. Run a mock recall on one recent batch and record where the trace breaks and how long it takes.
2. Map every system and interface that touches tracked stock, noting which fields each one sends and receives.
3. Decide which system is authoritative for batch and serial data and document the rule.
4. Change interfaces to carry batch, serial and expiry fields for tracked items and reject messages missing them.
5. Align item tracking settings across systems and keep the supplier's batch number alongside any internal one.
6. Make an end-to-end trace a required acceptance test in any ERP or warehouse system replacement.

## Where Mellorca fits

Mellorca helps operations teams map tracking data across systems, redesign interfaces so tracking survives every movement, and build traceability into system replacement plans. This work sits within [systems implementation and integration](/services/systems-implementation-integration/), often starting with a mock recall to find where the chain breaks.

## Method note

This article draws on Microsoft Dynamics 365 documentation and training material on item tracing and serial and batch number configuration as an example of how tracking dimensions work in ERP systems. Regulatory traceability requirements differ by product type and market and should be confirmed for each business. The opening example is illustrative.
