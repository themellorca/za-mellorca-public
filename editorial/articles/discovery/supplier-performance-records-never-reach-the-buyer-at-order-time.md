---
hub: discovery
record_id: DISC-046
slug: supplier-performance-records-never-reach-the-buyer-at-order-time
title: Supplier performance problems never reach the buyer placing the order
description: Late deliveries and quality rejections sit in team spreadsheets while buyers choose on price. How to agree supplier measures, feed them from receiving and show them at ordering.
lead: Late deliveries and quality rejections sit in team spreadsheets while buyers choose on price. How to agree supplier measures, feed them from receiving and show them at ordering.
category: Procurement & Supplier Operations
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Procurement & Supplier Operations
problem_domain: Procurement & Supplier Operations
problem_owner: Procurement manager, with operations and quality managers
budget_owner: COO or operations director
sources:
  - Evaluate a vendor and put a vendor on hold - Training | https://learn.microsoft.com/en-us/training/modules/configure-perform-procure-purchase-dyn365-supply-chain-mgmt/5-put-on-hold
  - Manage supplier relationships overview - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/source-to-pay-manage-vendor-relationships-overview
related:
  - Emergency purchases that skip the order process and are never reconciled | /discovery/emergency-purchases-bypass-purchase-orders-and-stay-unreconciled/
  - Invoice exceptions cannot be traced back to the original request | /discovery/invoice-exceptions-that-cannot-be-traced-to-the-original-request/
  - When procurement treats strategic sourcing and routine buying the same | /discovery/strategic-sourcing-and-routine-buying-run-through-the-same-process/
summary: Late deliveries and quality rejections sit in team spreadsheets while buyers choose on price. How to agree supplier measures, feed them from receiving and show them at ordering.
layout: plain
---
A food processing business in the Western Cape buys packaging, ingredients and maintenance services from around two hundred suppliers. Its quality team logs every rejected delivery in a spreadsheet. The warehouse keeps its own list of late deliveries on the receiving office whiteboard and in a notebook. Accounts payable knows which suppliers send invoices that never match the order. The production manager knows which maintenance contractor always needs a second visit. None of this reaches the buyer at the moment of ordering. When a reorder of labels comes in, the buyer sees a supplier name, a price and last month's order, and places the order with the supplier who has short-shipped three times this quarter.

The business has plenty of information about how its suppliers perform. It is simply kept in places the buying decision never touches.

## The problem in plain language

Supplier performance information is anything that tells you whether a supplier delivers what was promised: on-time delivery, complete deliveries, quality rejections, invoice accuracy, responsiveness to problems, and compliance with agreed terms. In many growing businesses each piece is recorded by the team that experiences it, in that team's own tool. Purchasing decisions, meanwhile, are made in the ERP or accounting system on price and availability. Unless someone connects the two, the supplier who performs badly keeps winning orders because nothing at the point of decision says otherwise.

The symptoms are repeat problems with the same suppliers, operations staff complaining that procurement "keeps using them", supplier reviews that happen only after a crisis, and buyers who rely on memory or a quick phone call to the warehouse before placing an important order.

## What procurement and operations leaders are actually trying to solve

Procurement and operations managers describe this as "we keep buying from suppliers who let us down" or "our supplier reviews are just opinions". What they want is a small number of agreed performance measures, collected from the systems where the evidence already sits, and shown to the buyer when choosing a supplier and to management when reviewing one.

## How systems can carry supplier performance

Business systems already have places to put this information. Microsoft's training unit on how to [evaluate a vendor and put a vendor on hold](https://learn.microsoft.com/en-us/training/modules/configure-perform-procure-purchase-dyn365-supply-chain-mgmt/5-put-on-hold) in Dynamics 365 Supply Chain Management describes grouping vendor evaluation criteria, attaching them to procurement categories, and rating each vendor against each criterion, with an average rating that updates automatically. The same unit describes vendor hold settings that can stop new purchase requisitions, purchase orders, invoices or payments for a vendor. Microsoft's overview of [managing supplier relationships](https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/source-to-pay-manage-vendor-relationships-overview) lists monitoring supplier performance using metrics such as delivery time, quality and compliance as part of the process, and notes that evaluations can be done manually against criteria while key performance indicators support a consistent approach.

The lesson is not that one product solves this. It is that ratings and holds are only as useful as the evidence that feeds them and the point at which buyers see them. A rating entered once a year from memory will not stop a bad order next week. A rating fed from receiving and quality records, and visible when the order is raised, can.

## Why this becomes urgent

Spend growth is the common trigger. When a business has a handful of suppliers, the buyer knows each one personally. As spend grows across more categories, sites and buyers, that personal knowledge stops covering everyone, and new buyers have none of it. Other triggers include a costly quality failure traced back to a supplier with a known history, a customer audit asking how suppliers are monitored, and a supplier-base expansion that brings in providers nobody has worked with before.

## The economic consequence

Poor supplier performance costs money in ways that rarely show up as one line. Late and short deliveries cause production delays, overtime and expedited freight. Quality rejections cost inspection time, rework and sometimes customer returns. Invoice errors cost accounts payable hours of matching and querying. Each of these is absorbed by a different team's budget, so the total cost of a poorly performing supplier is invisible, while its low price is very visible. That imbalance pushes buyers towards the cheapest quote even when the full cost is higher. There is also a negotiation cost: without evidence, the business cannot hold a supplier to account in a review or use performance to argue for better terms.

## The root cause

The root cause is that nobody owns supplier performance as a measure. Each team records the problems it feels, in its own format, for its own purposes. There is no agreed definition of on-time or complete, no shared supplier identifier across the spreadsheets, and no point in the purchasing process that asks for performance before an order is placed. A second cause is that receiving and quality checks are often recorded outside the system that holds the purchase order, so the system cannot compare what was ordered with what arrived. Related problems arise with contract terms, discussed in [why negotiated supplier terms cannot be compared side by side](/discovery/why-negotiated-supplier-terms-cannot-be-compared-side-by-side/), and with compliance documents, discussed in [why supplier compliance documents expire when tracked by hand](/discovery/supplier-insurance-and-compliance-documents-expire-when-tracked-by-hand/).

## A practical intervention

Agree three to five measures. Start with measures the business can collect reliably: on-time delivery against the promised date, complete delivery against the ordered quantity, quality rejections, and invoice accuracy. Write each definition down so operations, quality and finance count the same way.

Record evidence where the order lives. Receive goods against the purchase order in the ERP, with the actual date and quantity, and log quality rejections against the same order. That lets the system calculate delivery performance without anyone maintaining a separate spreadsheet.

Bring the score to the buyer. Show each supplier's recent performance on the supplier record and, where the system allows, on the screen where buyers choose a supplier or approve a quote. Use holds for suppliers with serious unresolved problems so new orders cannot be raised without a decision.

Review the important suppliers regularly. Hold a short quarterly review with the top suppliers by spend and risk, using the measures as evidence. Agree actions with the supplier and record them.

Close the loop. When a supplier improves, let the score show it. When a supplier does not, move volume to alternatives and record why.

## Diagnostic questions

- Where are late deliveries, short deliveries and quality rejections recorded today, and by whom?
- Could a buyer see a supplier's delivery record for the last quarter before placing an order?
- Do operations, quality and finance use the same definition of an on-time delivery?
- When did you last review a key supplier using evidence rather than opinion?
- Are goods received against the purchase order in the system, with actual dates and quantities?

## What good looks like

A short set of supplier measures is defined once and calculated from receiving, quality and invoice records in the main system. Buyers see a supplier's recent performance when they choose a supplier. Suppliers with serious problems are placed on hold until someone decides how to proceed. Key suppliers are reviewed quarterly with evidence, and volume moves towards suppliers who perform.

## Where Mellorca fits

Mellorca helps businesses define practical supplier measures, connect receiving and quality records to the purchasing system, and surface performance where buying decisions are made, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading sits under our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic.

## Practical next actions

1. List every place supplier problems are recorded today and who maintains each one.
2. Agree three to five supplier measures with operations, quality and finance, and write down each definition.
3. Make receiving against the purchase order, with actual date and quantity, a required step in the warehouse.
4. Calculate the measures for your top twenty suppliers by spend for the last quarter.
5. Show the results on the supplier record and brief buyers to check them before placing orders.
6. Hold a quarterly evidence-based review with the five most important suppliers.

## Common questions

### Which supplier performance measure should we start with?

On-time and complete delivery is usually the easiest to collect and the most useful, provided goods are received against the purchase order. Quality and invoice accuracy can follow once that is reliable.

### Should buyers be blocked from using poorly performing suppliers?

Only for serious unresolved problems, and with a clear owner who can lift the hold. For lesser issues, visibility at the point of ordering is usually enough to change behaviour.

### Do we need a separate supplier management system?

Not to start. Most ERP and purchasing systems can record receipts, rejections and simple ratings. A separate tool becomes worthwhile when the supplier base and the number of measures outgrow what the main system can show clearly.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. System capabilities are described using one ERP vendor's documentation; other systems offer similar supplier evaluation and hold features. No performance or cost figures are claimed.*
