---
hub: discovery
record_id: DISC-120
slug: partial-fulfilment-creates-inconsistent-order-status
title: When a partly shipped order shows a different status in every system
description: Nine lines shipped, three on backorder: the store, ERP, courier and CRM each say something different. How to design one status model so split shipments read the same everywhere.
lead: Nine lines shipped, three on backorder: the store, ERP, courier and CRM each say something different. How to design one status model so split shipments read the same everywhere.
category: Inventory & Order Operations
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Inventory & Order Operations
problem_domain: Inventory & Order Operations
problem_owner: Operations or supply chain manager
budget_owner: COO or managing director
sources:
  - OrderFulfillmentStatus - Storefront API | https://shopify.dev/docs/api/storefront/latest/enums/OrderFulfillmentStatus
  - FulfillmentOrderStatus - GraphQL Admin | https://shopify.dev/docs/api/admin-graphql/latest/enums/FulfillmentOrderStatus
  - Order statuses | https://woocommerce.com/document/managing-orders/order-statuses/
related:
  - Why sales and warehouse systems need one product identifier | /discovery/why-sales-and-warehouse-systems-need-one-product-identifier/
  - Finance and operations report different stock ageing for the same goods | /discovery/how-finance-and-operations-end-up-with-two-inventory-ageing-reports/
  - New SKUs go on sale before every system has the product data | /discovery/launching-a-new-sku-before-every-system-knows-it-exists/
summary: Nine lines shipped, three on backorder: the store, ERP, courier and CRM each say something different. How to design one status model so split shipments read the same everywhere.
layout: plain
---
A customer of a Gauteng homeware wholesaler orders twelve product lines. The warehouse has stock for nine, ships them on Tuesday, and puts the other three on backorder. The online store marks the order as partially fulfilled. The ERP shows the sales order as open, because not every line has shipped. The courier platform shows a delivered parcel. The invoicing run picks up the shipped lines and bills them. And the sales rep, looking at the CRM, sees a status of "processing" that was set when the order was first received. When the customer phones to ask where the rest of the order is, four people give four different answers.

Partial fulfilment is normal in distribution and retail. What goes wrong is that each system describes it in its own way, and nobody has decided which description is true.

## What the problem looks like

The signs are easy to recognise. Orders show as complete in one system and open in another. Customers receive "your order has shipped" messages for an order that is only half sent. Finance invoices shipped lines but the remaining lines sit for weeks without anyone checking them. Backorders are tracked in a spreadsheet because the order system does not show them clearly, a problem covered in [backorders tracked in spreadsheets instead of the order system](/discovery/backorders-tracked-in-spreadsheets-instead-of-the-order-system/). Sales staff phone the warehouse to find out what has actually left.

Buyers searching for help use phrases such as "order status not syncing between Shopify and ERP", "partially shipped orders show as completed" or "how to handle split shipments". What they need is a status model that represents line-level reality and travels consistently between systems.

## How platforms model fulfilment status

E-commerce and order platforms each have their own status vocabulary, and the differences matter when systems are connected. Shopify's documentation for the [order fulfilment status](https://shopify.dev/docs/api/storefront/latest/enums/OrderFulfillmentStatus) lists values including unfulfilled, partially fulfilled, in progress, on hold, scheduled and fulfilled, with partially fulfilled meaning only some items in the order have been fulfilled. Separately, its [fulfilment order status](https://shopify.dev/docs/api/admin-graphql/latest/enums/FulfillmentOrderStatus) tracks individual units of fulfilment work as open, in progress, on hold, scheduled, incomplete, cancelled or closed. In other words, the platform itself distinguishes the state of the whole order from the state of each piece of fulfilment work.

WooCommerce takes a simpler approach. Its documentation of [order statuses](https://woocommerce.com/document/managing-orders/order-statuses/) lists pending payment, processing, on hold, completed, cancelled, refunded, failed and draft, and describes fulfilment as a move from processing to completed. It does not describe a partial shipment status. A business that connects a store using that model to an ERP that tracks quantity shipped per line has to decide how the two map, or the store will show "processing" until the last item ships, or "completed" as soon as the first parcel leaves.

ERP systems typically track quantities ordered, shipped and invoiced per line. That is the richest model, but it is often summarised into a single header status when sent to other systems, and the detail is lost on the way.

## Why it becomes urgent

The most common trigger is an ERP or warehouse management system replacement. The new system has a different status model, the integrations are rebuilt, and the mapping decisions that were made implicitly years ago have to be made again. Adding a new sales channel, a third-party warehouse or a courier integration has the same effect on a smaller scale.

## The economic consequence

Inconsistent order status costs money in several ways. Customer service time goes into investigating orders that look different in each system. Customers lose confidence when messages contradict each other, which matters most for business customers placing repeat orders. Unshipped lines are forgotten, so revenue is delayed or lost when the customer cancels the remainder. Invoices may not match deliveries, creating disputes and credit notes. Stock can be reserved for lines that will never ship; the stock consequences are covered in [why a cancelled order keeps its stock locked away](/discovery/why-a-cancelled-order-keeps-its-stock-locked-away/).

## Root causes

- **Header status is used where line status is needed.** A single order status cannot describe nine lines shipped and three on backorder.
- **Each system was allowed to be the authority.** The store, ERP, warehouse system and CRM all set status independently.
- **Status mapping was never designed.** Integrations copy a field from one system to another without a translation table that both sides agree on.
- **Backorder rules are unclear.** Whether remaining lines wait, ship later, or are cancelled is decided case by case.

## The practical intervention

First, decide which system owns fulfilment truth. For most businesses with an ERP or warehouse system, that system records what has physically been picked and shipped per line. Every other system should read status from it, not set its own.

Second, define a small, shared status model at two levels. At line level: ordered, allocated, shipped, backordered, cancelled. At order level: a derived status that summarises the lines, such as "partially shipped, three lines on backorder until a given date". Write a mapping table that shows how each system's own statuses translate into this model, including the cases where a platform has no equivalent.

Third, set backorder policy explicitly: how long remaining lines wait, when the customer is told, and when unshipped lines are automatically cancelled and stock released.

Fourth, fix customer communications so that each shipment generates its own notice listing what was sent and what remains. Finally, give sales and service staff a view of line-level status; see [why salespeople cannot see whether an order has been fulfilled](/discovery/salespeople-cannot-see-whether-an-order-has-been-fulfilled/).

## Diagnostic questions

- Pick ten partially shipped orders from last month. Does each system show the same status for each one?
- Which system is the authority for what has shipped, and do the other systems read from it?
- Is there a written mapping between your store's statuses and your ERP's?
- What happens to an unshipped line after thirty days, and who decides?
- Do customers receive a notice per shipment that lists what is still outstanding?

## What good looks like

One system records line-level fulfilment. Every other system displays a status derived from it, using a mapping both teams have signed off. Partially shipped orders are visible as such everywhere, with the remaining lines and their expected dates. Backorders follow a written policy. Customers get accurate shipment messages. During any system replacement, the status model and mapping are treated as requirements, not as details for the integration developer. Stock disagreements often share the same roots; see [why inventory numbers disagree across systems](/discovery/why-inventory-numbers-disagree-across-systems/).

## Where Mellorca fits

Mellorca helps distribution and retail businesses design order status models, decide system authority, build or correct the integrations between store, ERP, warehouse and CRM, and carry the design through ERP or warehouse system replacements so the same problem is not rebuilt in the new platform.

## Practical next actions

1. Sample ten recent partially shipped orders and record the status each system shows for each one.
2. Agree which system owns shipped quantities per line and make it the source for all other systems.
3. Define a shared line-level and order-level status model and write the mapping from each platform's statuses to it.
4. Write a backorder policy covering waiting time, customer notification and automatic cancellation.
5. Change shipment notifications so each parcel's message lists what was sent and what remains outstanding.
6. Include the status model and mapping as formal requirements in any ERP, warehouse or store platform change.

*Method note: status definitions are taken from Shopify and WooCommerce documentation as examples of how platforms differ. ERP behaviour varies by product and configuration. The opening scenario is illustrative.*
