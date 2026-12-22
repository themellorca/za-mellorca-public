---
hub: discovery
record_id: DISC-048
slug: catalogue-and-free-text-purchases-follow-different-approval-rules
title: Catalogue purchases follow rules while everything else is bought ad hoc
description: The catalogue gets quick, controlled approval; other buying arrives by message and is approved however the buyer guesses. How to give both one front door and category-based rules.
lead: The catalogue gets quick, controlled approval; other buying arrives by message and is approved however the buyer guesses. How to give both one front door and category-based rules.
category: Procurement & Supplier Operations
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Procurement & Supplier Operations
problem_domain: Procurement & Supplier Operations
problem_owner: Procurement manager
budget_owner: CFO or COO
sources:
  - Purchase requisition overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview
  - Procurement catalogs overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/procurement-catalogs
  - Purchase requisition workflow - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow
related:
  - Purchase approvals go to the wrong people when suppliers multiply | /discovery/purchase-approvals-go-to-the-wrong-people-when-suppliers-multiply/
  - Purchases split across cost centres stall because nobody knows who approves | /discovery/purchases-split-across-cost-centres-stall-in-approval/
  - When procurement treats strategic sourcing and routine buying the same | /discovery/strategic-sourcing-and-routine-buying-run-through-the-same-process/
summary: The catalogue gets quick, controlled approval; other buying arrives by message and is approved however the buyer guesses. How to give both one front door and category-based rules.
layout: plain
---
An engineering services company in Gqeberha set up an online catalogue two years ago for its most common purchases: safety boots, gloves, stationery, standard fasteners and a few consumables. Catalogue orders go to pre-approved suppliers at agreed prices and need only a supervisor's click. Everything else is bought another way. Site managers send WhatsApp messages to the buyer, email quotes they found themselves, or buy on a company card and claim the cost later. A request for a hydraulic hose fitting arrives as a photo with "same as last time, urgent". Some of these purchases go through three approvals; others go through none. The catalogue covers a small share of spend, and the rest follows whatever route the requester happens to choose.

The business has two purchasing processes, and the one without rules is carrying most of the volume.

## The problem in plain language

Catalogue purchasing is structured. The items, suppliers and prices are agreed in advance, so a request can be approved quickly and turned into an order automatically. Non-catalogue purchasing, sometimes called free-text or ad hoc buying, covers anything that is not in the catalogue. In many businesses it has no defined process at all. It arrives by email, message or phone, with whatever information the requester thought to include, and it is approved by whoever the buyer thinks should see it.

The symptoms are inconsistent approval for similar purchases, the same items bought repeatedly from different suppliers at different prices, buyers spending most of their time re-keying free-text requests, spend that cannot be reported by category, and a catalogue that never grows because nobody notices which non-catalogue items are bought often.

## What procurement leaders are actually trying to solve

Procurement managers describe this as "half our buying goes around the system" or "the catalogue works but nobody uses it for most things". What they want is one front door for every purchase, with the catalogue as the fast lane and a clear, consistent route for everything else, and a way to move frequently bought items into the catalogue.

## How purchasing systems separate the two routes

Purchasing systems are designed to handle both routes in one process. Microsoft's [purchase requisition overview](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview) for Dynamics 365 Supply Chain Management describes selecting items from a procurement catalogue or requesting items that are not in a catalogue by selecting a procurement category and entering the product details. Both kinds of line go through the same requisition and workflow. The vendor's [procurement catalogs overview](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/procurement-catalogs) explains that catalogues can enforce purchasing policies so employees can order only allowed items, and that a category access policy rule controls which procurement categories are available on a requisition. Its [purchase requisition workflow](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow) article describes configuring which expenditures need review and which can be approved automatically.

The design principle is useful whichever system a business runs: non-catalogue requests are not a different process, they are the same process with a category instead of a catalogue item, and the category decides the rules.

## Why this becomes urgent

Supplier-base expansion is the common trigger. A catalogue is built around a handful of suppliers. As the business grows into new sites, services and customer contracts, it needs goods and services the catalogue was never designed for, and the share of non-catalogue buying rises. Other triggers include an audit finding on unapproved purchases, a new financial director asking for spend by category, and a cost-cutting drive that reveals the same item being bought at very different prices.

## The economic consequence

Inconsistent non-catalogue buying costs money in several ways. Prices are not negotiated, so the business pays list or emergency rates for items it buys every month. Buyer time goes on re-keying requests and chasing missing details instead of sourcing. Approval is uneven: some large purchases slip through with little scrutiny while small ones wait for senior sign-off. And because non-catalogue spend is often not categorised, finance cannot see the pattern, so the catalogue never expands to cover the items that would benefit most.

## The root cause

The root cause is that the catalogue was treated as the purchasing process, rather than as one lane within it. When the catalogue was launched, nobody designed the route for everything else, so requesters defaulted to email and messages. Category structures are often missing or too coarse to drive rules. And there is no feedback loop: nobody reviews non-catalogue spend to decide which items should be added to the catalogue. Related problems with incomplete requests are covered in [why purchase requests arrive without enough information to approve](/discovery/purchase-requests-that-arrive-without-enough-information-to-approve/), and with requests lost in inboxes in [why procurement requests disappear into email](/discovery/why-procurement-requests-disappear-into-email/).

## A practical intervention

Create one front door. Every purchase, catalogue or not, starts as a request in the same system or form. Messages and emails are redirected there, politely but consistently.

Give non-catalogue requests a structure. Require a procurement category, a description, an estimated value, a suggested supplier if known and a business reason. The category should drive which approval route applies, so similar purchases are treated the same way regardless of who raised them.

Set rules by category and value. Decide, for each category, the approval steps and whether a buyer must source the item. Let low-value, low-risk categories be approved quickly; send high-value or sensitive ones through procurement review.

Review non-catalogue spend monthly. Report non-catalogue requests by category, item and supplier. Where the same item or service appears repeatedly, negotiate a price and add it to the catalogue.

Track the catalogue share. Measure the proportion of requests and spend going through the catalogue over time. A rising share shows the fast lane is growing to match what the business actually buys. The [cost of manual purchase order creation](/patterns/the-cost-of-manual-purchase-order-creation/) explains why moving volume to the structured lane saves buyer time.

## Diagnostic questions

- What share of your purchase requests and spend goes through the catalogue today?
- How do non-catalogue requests reach the buyer: one form, or email, messages and calls?
- Do two similar non-catalogue purchases follow the same approval route?
- Can you report non-catalogue spend by category?
- When was an item last added to the catalogue because it was bought often outside it?

## What good looks like

Every purchase starts in one place. Catalogue items flow quickly at agreed prices. Non-catalogue requests carry a category and enough detail to act on, and their approval route depends on category and value, not on who sent them. Non-catalogue spend is reviewed monthly, and frequently bought items move into the catalogue, so the structured share of buying grows over time.

## Where Mellorca fits

Mellorca helps businesses design a single purchase request route, set category-based rules for non-catalogue buying and build the reporting that shows which items belong in the catalogue, through [digital operations improvement](/services/digital-operations-improvement/). Related reading sits under our [inventory and order operations](/topics/inventory-and-order-operations/) topic.

## Practical next actions

1. Measure the share of last quarter's purchase requests and spend that went through the catalogue.
2. Create one request form or system entry point for all purchases and announce it to requesters.
3. Make procurement category, description, estimated value and business reason required for non-catalogue requests.
4. Define approval steps for each category and value band, and apply them to catalogue and non-catalogue requests alike.
5. Run a monthly report of non-catalogue spend by item and supplier, and add frequent items to the catalogue.
6. Track the catalogue share every quarter and set a target for raising it.

## Common questions

### Should non-catalogue purchases be banned?

No. Every business needs to buy things that are not in a catalogue. The aim is a consistent route for those purchases and a habit of moving frequent items into the catalogue.

### What share of spend should go through the catalogue?

There is no universal figure; it depends on how standard your purchases are. Track your own share and aim for it to rise as frequently bought items are added.

### Who should decide what goes into the catalogue?

Procurement, using the monthly non-catalogue spend report and input from the main requesting teams. Items bought repeatedly at varying prices are the strongest candidates.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Catalogue and requisition mechanisms are described using one ERP vendor's documentation; other purchasing systems offer similar catalogue and free-text request features. No savings or volume figures are claimed.*
