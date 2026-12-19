---
hub: patterns
record_id: PAT-432
slug: the-cost-of-manual-purchase-order-creation
title: The Cost of Manual Purchase Order Creation
description: A buyer reads a stock report, checks a spreadsheet of suppliers, and types each purchase order line by hand. What manual PO creation costs in time, errors and stock.
lead: A buyer reads a stock report, checks a spreadsheet of suppliers, and types each purchase order line by hand. What manual PO creation costs in time, errors and stock.
category: Procurement, Suppliers & Inventory
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Procurement, Suppliers & Inventory
pattern_family: Procurement, Suppliers & Inventory
observable_condition: A buyer reviews stock reports and informal requests, looks up suppliers and prices in a spreadsheet, and types each purchase order by hand, so ordering depends on her time and memory.
primary_identification: Manual replenishment: reorder levels, preferred suppliers and demand signals are not held in the system, so it cannot propose orders and each one is rebuilt by a person.
commercial_value_dimensions: Buyer capacity, stock availability, working capital, purchasing and delivery cost, and continuity of purchasing
sources:
  - Set up inventory replenishment in Dynamics 365 Business Central - Training | https://learn.microsoft.com/en-us/training/modules/set-up-inventory-replenishment-dynamics-365-business-central/
  - Purchase requisition overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview
related:
  - Why Supplier Information Is Re-entered Across Systems | /patterns/why-supplier-information-is-re-entered-across-systems/
  - Why does buying something internally take so long? | /patterns/why-does-buying-something-internally-take-so-long/
  - The hidden cost of re-keying order information | /patterns/the-hidden-cost-of-re-keying-order-information/
summary: A buyer reads a stock report, checks a spreadsheet of suppliers, and types each purchase order line by hand. What manual PO creation costs in time, errors and stock.
layout: plain
---
## Observable condition

Every morning, the buyer prints a stock report, compares it with what she remembers about upcoming jobs and decides what to order. For each item, she looks up the usual supplier, last price and pack size in a spreadsheet, then types a purchase order into the accounting system line by line. Requests from the workshop arrive by email and phone and are added as separate orders. If she is on leave, ordering mostly stops, or someone else does it from memory and orders the wrong pack size.

Purchase orders do get created, and most are correct. But each one takes minutes of manual work, depends on one person's judgement and knowledge, and is only as timely as the moment she gets to it.

An illustrative example: an agricultural equipment dealer in the Free State with a workshop and a parts counter. Around forty purchase orders are created a week, all by hand. Stock-outs of fast-moving parts are common, while slow items are over-ordered because nobody had time to check usage.

## Realisation

The realisation is that most purchase orders are not decisions. They are the predictable result of stock falling below a level, a job needing parts or an approved request. The information to generate them, such as item, quantity, preferred supplier and price, already exists in the business's systems. Typing them by hand converts a routine calculation into a daily administrative task.

Business software has supported this for a long time. Microsoft's training module on [inventory replenishment in Dynamics 365 Business Central](https://learn.microsoft.com/en-us/training/modules/set-up-inventory-replenishment-dynamics-365-business-central/) covers setting up requisition worksheets and an item vendor catalogue and creating purchase orders from the worksheet. Microsoft's [purchase requisition overview](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview) explains how approved requisitions can generate purchase orders, including automatically where the system is configured to, and how requisition lines from several requests can be consolidated into one order. Many small business accounting and inventory packages offer simpler versions of the same idea.

**Realisation prompt:** of last week's purchase orders, how many needed genuine judgement, and how many simply followed a rule nobody had written down?

## Identification

This is a manual replenishment pattern. The visible symptom is purchase orders created line by line from reports and memory. The common assumption is that purchasing needs experienced human judgement on every order. The structural cause is that reorder rules, preferred suppliers and demand signals are not held in the system, so the system cannot propose orders and a person must reconstruct them each time.

Related patterns: [how purchase requests get lost in an inbox](/patterns/how-purchase-requests-get-lost-in-an-inbox/), [why purchase approvals turn into a queue that slows the business](/patterns/why-purchase-approvals-turn-into-a-queue-that-slows-the-business/) and [when one missing item stops a larger process](/patterns/when-one-missing-item-stops-a-larger-process/). This article focuses on the creation of the purchase order itself.

## Diagnosis

- **No reorder levels in the system.** Minimum stock and reorder quantities live in the buyer's head or a spreadsheet.
- **Supplier details are separate.** Preferred supplier, price and pack size are looked up in a different file for each item.
- **Demand arrives informally.** Workshop and project needs come by email or phone instead of as requests linked to jobs.
- **Orders are not consolidated.** Separate requests for the same supplier become separate purchase orders.
- **Purchasing depends on one person.** The knowledge needed to order correctly is not documented or shared.

## Commercial impact

The commercial value at stake is buyer capacity, stock availability, working capital, purchasing cost and continuity.

The direct cost is time. If forty orders a week take ten minutes each, that is close to seven hours a week of typing and checking, before chasing approvals and confirmations. That time could go into negotiating prices, managing supplier performance or reducing stock.

The larger costs are in stock. Manual ordering happens when someone has time, not when stock needs it, so fast movers run out and slow movers are over-ordered. Stock-outs delay jobs and lose counter sales. Overstock ties up cash and shelf space. Unconsolidated orders increase delivery charges and miss volume pricing. Typing errors in quantities, codes or prices cause wrong deliveries and invoice disputes.

Finally, dependence on one buyer is a continuity risk. Leave, illness or resignation can stop purchasing or lead to costly mistakes.

## Common misidentification

The usual response is to hire an assistant buyer or to ask the buyer to work faster. That adds capacity without changing the method. Another response is to buy a new inventory system and expect it to fix ordering. Without reorder rules and supplier data loaded, a new system produces the same manual process on a different screen.

## Possibility

In a better state, the system holds a reorder level, reorder quantity and preferred supplier for each regular item. Each day it proposes purchase orders based on stock, open jobs and approved requests, grouped by supplier. The buyer reviews the proposals, adjusts where judgement is needed and approves them, rather than typing them. Workshop and project needs arrive as requests linked to jobs. The buyer's time moves from creating orders to managing exceptions, suppliers and stock levels.

## Intervention

Start with the hundred items you order most often. Set reorder levels, quantities and preferred suppliers for those in your system, and let it propose orders for them.

## Practical next actions

1. **Time the current process.** Measure how long it takes to create a typical week's purchase orders.
2. **Identify the routine items.** List the items ordered most often from the same supplier in similar quantities.
3. **Load reorder rules.** Set minimum levels, reorder quantities and preferred suppliers for those items.
4. **Use suggested orders.** Turn on the replenishment or requisition feature your system offers, and review its proposals daily.
5. **Capture demand as requests.** Replace emailed and phoned needs with requests linked to jobs or cost centres.
6. **Consolidate by supplier.** Group requests into one order per supplier per cycle to reduce delivery costs.

## Diagnostic questions

- How many hours a week go into typing purchase orders?
- Where are reorder levels and preferred suppliers recorded today?
- How often do fast-moving items run out?
- Who can place orders correctly when the buyer is away?
- How many separate orders went to the same supplier last week?

## Article summary

Manual purchase order creation turns predictable replenishment into a daily typing task that depends on one person's memory and timing. The result is lost buyer time, stock-outs, overstock and unconsolidated orders. Loading reorder rules and letting the system propose orders puts the buyer's judgement where it matters. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how purchase orders are created in your business and how Mellorca may be able to help.
