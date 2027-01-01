---
hub: patterns
record_id: PAT-417
slug: why-manual-picking-or-allocation-rules-become-bottlenecks
title: Why Manual Picking or Allocation Rules Become Bottlenecks
description: Which location ships, who gets scarce stock and how picks are grouped are business rules. When one person applies them by hand each morning, the warehouse waits and decisions vary.
lead: Which location ships, who gets scarce stock and how picks are grouped are business rules. When one person applies them by hand each morning, the warehouse waits and decisions vary.
category: Orders, Fulfilment & Logistics
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: Orders, Fulfilment & Logistics
pattern_family: Orders, Fulfilment & Logistics
observable_condition: Pickers wait each morning while one person decides which location fulfils each order, who gets scarce stock, whether to split and how to group pick lists; decisions change when that person is away.
primary_identification: Rules held as personal judgement: allocation, priority, split and pick-grouping rules are applied by hand per order instead of configured in the system, so throughput is capped by one person's attention.
commercial_value_dimensions: Fulfilment speed, picking productivity, shipping cost, customer experience and key-person risk
sources:
  - Pick items for warehouse shipment - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/warehouse-how-to-pick-items-for-warehouse-shipment
  - Configure warehouse processes - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/warehouse-setup-warehouse
related:
  - When Warehouse, Sales and Finance Disagree About Order Status | /patterns/when-warehouse-sales-and-finance-disagree-about-order-status/
  - Why returns become a cross-department investigation | /patterns/why-returns-become-a-cross-department-investigation/
  - When Fulfilment Capacity Depends on Spreadsheet Trackers | /patterns/when-fulfilment-capacity-depends-on-spreadsheet-trackers/
summary: Which location ships, who gets scarce stock and how picks are grouped are business rules. When one person applies them by hand each morning, the warehouse waits and decisions vary.
layout: plain
---
## Observable condition

A Johannesburg online retailer of baby and nursery products ships from a main warehouse in Midrand and a smaller store in Cape Town. Every morning the operations lead opens the overnight orders and decides, one by one, which location should fulfil each order, whether a split shipment is acceptable, which orders get the last units of a popular pram, and how the pick lists should be grouped. The pickers wait until the lists are printed.

On a normal day this takes an hour. During a sale it takes most of the morning, and picking starts late. When the operations lead is on leave, a colleague follows a page of notes and gets several decisions wrong: Cape Town customers are shipped from Midrand, a wholesale customer's reserved stock goes to web orders, and a batch of single-item orders is picked one at a time instead of together.

## Realisation

The realisation is that the rules for picking and allocation exist, but only in one person's head. Which location fulfils which region, who gets priority when stock is short, when to split an order, how to group picks: these are business rules, and the business follows them every day. Because they are applied by hand, every order has to pass through the one person who knows them, and the warehouse can only move as fast as that person decides.

Manual allocation also hides the rules from scrutiny. Nobody can say whether they are the right rules, because nobody has written them down.

**Realisation prompt:** if the person who allocates orders and builds pick lists were away tomorrow, could anyone else apply the same rules and get the same result?

## Identification

This is a pattern of operational rules held as personal judgement instead of system configuration. The visible symptoms are picking that starts late, a morning queue of orders waiting to be allocated, inconsistent decisions on busy days or when the usual person is away, and pickers walking the same aisles several times for orders that could have been grouped. The common assumption is that the warehouse needs more people. The structural cause is that allocation and pick grouping are decided manually for each order, so throughput is capped by one person's attention.

It is a specific operational case of [routine decisions all waiting for one manager](/patterns/when-routine-decisions-all-wait-for-one-manager/). What makes it distinct is that the decisions are repetitive and rule-based: most of them could be written down once and applied automatically, leaving only genuine exceptions for a person.

## Diagnosis

- **Location choice is manual.** Someone decides which warehouse or store fulfils each order, using knowledge of stock, distance and cost that the system does not hold as rules.
- **Priority rules are unwritten.** When stock is short, who gets it, whether reserved customers, oldest orders or highest value, depends on who is allocating.
- **Split decisions are case by case.** Whether to ship part of an order now or wait for the rest is decided afresh for every order.
- **Pick lists are built by hand.** Orders are printed one at a time, so pickers cannot batch by zone, item or route.
- **Exceptions and routine are mixed.** The few orders that need judgement wait in the same queue as the many that do not.

Commerce and warehouse software shows how these rules can be configured instead. [Shopify's help documentation on order routing](https://help.shopify.com/en/manual/fulfillment/setup/order-routing) describes assigning orders to fulfilment locations automatically using ranked rules, with defaults to minimise split fulfilments, stay within the destination market and ship from the closest location, and the option to add custom rules. [Microsoft's Business Central guidance on picking items for warehouse shipment](https://learn.microsoft.com/en-us/dynamics365/business-central/warehouse-how-to-pick-items-for-warehouse-shipment) describes creating picks in bulk from a pick worksheet, grouping them per customer, item, zone, bin or due date, sorting lines by bin ranking to match the warehouse layout, and giving reserved demand priority so that picking for other orders does not take stock already promised. Those are the same decisions the operations lead makes every morning, expressed as settings. Microsoft's guidance on [setting up warehouse management](https://learn.microsoft.com/en-us/dynamics365/business-central/warehouse-setup-warehouse) treats the same choices as configuration: bin types, put-away templates and rules such as picking the items that expire first are set once, so routine allocation follows the rule and people handle the exceptions.

## Commercial impact

The commercial value at stake is fulfilment speed, labour productivity, shipping cost, customer experience and key-person risk.

When allocation is manual, picking cannot begin until it is done. A late start compresses the day, pushes orders past courier collection times and turns routine days into rushes.

Ungrouped picking wastes labour. Pickers walk further and handle more lists than necessary, which costs time on every order.

Inconsistent location choices raise shipping costs, for example by sending parcels across the country when a nearer store had stock, and by splitting orders that could have shipped together.

Inconsistent priority damages relationships. A trade customer whose reserved stock goes to a web order, or a loyal customer who loses the last unit to a new one, experiences the business as unreliable.

Above all, the business depends on one person for every order. Growth, sales events and leave all hit the same bottleneck.

## Common misidentification

The usual response is to add pickers. More pickers waiting for the same allocation step do not move orders faster.

Another is to train a second person to allocate. That reduces the key-person risk but keeps the work manual, and two people often apply the rules slightly differently.

A third is to buy a warehouse system and assume it will fix the problem. A system can apply rules automatically only once the business has decided what those rules are.

## Possibility

In a better state, the business has written down its allocation and picking rules: which location serves which areas, the order of priority when stock is short, when to split and when to wait, and how picks are grouped. Those rules are configured in the order or warehouse system and applied as orders arrive. Pick lists are generated in batches suited to the warehouse layout. The operations lead reviews only the exceptions the rules cannot settle, and spends the rest of the time improving the rules. The discovery note on [pickers being sent to fetch orders that have already changed](/discovery/why-pickers-are-sent-to-fetch-orders-that-have-already-changed/) describes a related failure that clear, system-driven allocation helps prevent.

## Intervention

Begin by recording the decisions as they are made. For a week, ask the person who allocates orders to note, for each non-obvious decision, what they chose and why. The notes become the first draft of the rules. The [inventory and order operations](/topics/inventory-and-order-operations/) topic page collects related patterns, and our [business automation service](/services/business-automation/) helps businesses turn allocation and picking rules into configured, testable automation.

## Practical next actions

1. **Log a week of decisions.** Record each allocation, split and priority decision and the reason behind it.
2. **Write the rules down.** Turn the reasons into explicit rules for location choice, stock priority, splitting and pick grouping.
3. **Separate routine from exceptions.** Identify which orders the rules settle fully and which still need a person.
4. **Configure the rules.** Set up location routing, reservation priority and pick grouping in your order or warehouse system.
5. **Batch the picking.** Generate pick lists by zone, item or route rather than one order at a time.
6. **Review results weekly.** Compare picking start times, shipping costs and split rates before and after, and refine the rules.

## Common questions

### Will automatic allocation make worse decisions than our experienced person?

For routine orders, written rules usually match the experienced person's choices and apply them more consistently. The exceptions that need judgement still go to that person, who now has time to handle them properly.

### What if our rules change during sales or peak periods?

Rules can be adjusted for a defined period, such as allowing more split shipments during a sale. Having them written down makes it easier to change them deliberately and change them back afterwards.

### Do we need two warehouses for allocation rules to matter?

No. Even with one location, rules for stock priority, splitting and pick grouping decide how quickly and fairly orders are fulfilled, and they are just as likely to live in one person's head.

## Diagnostic questions

- Does picking start as soon as orders arrive, or after someone has allocated them?
- Are your rules for location choice, stock priority and splitting written down anywhere?
- Do allocation decisions change when the usual person is away?
- Are pick lists grouped to reduce walking, or printed one order at a time?
- How many orders each day genuinely need human judgement to allocate?

## Article summary

When picking and allocation rules live in one person's head, every order waits for that person, decisions change with whoever is on duty, and the warehouse moves only as fast as the morning allocation. Writing the rules down, configuring location routing, stock priority and pick grouping in the system, and leaving only real exceptions for people removes the bottleneck and makes fulfilment consistent. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how your orders are allocated and picked and how Mellorca may be able to help.
