---
hub: discovery
record_id: DISC-144
slug: payment-gateway-payouts-that-finance-matches-by-hand
title: Payment gateway payouts that finance still matches by hand
description: Each gateway deposit bundles hundreds of orders, net of fees, refunds and chargebacks. How a clearing account per gateway and imported settlement detail make payouts reconcile themselves.
lead: Each gateway deposit bundles hundreds of orders, net of fees, refunds and chargebacks. How a clearing account per gateway and imported settlement detail make payouts reconcile themselves.
category: Finance Close & Reconciliation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance Close & Reconciliation
problem_domain: Finance Close & Reconciliation
problem_owner: Financial manager or bookkeeper
budget_owner: CFO or owner-manager
sources:
  - Payout reconciliation | https://docs.stripe.com/payouts/reconciliation
  - Payout reconciliation report | https://docs.stripe.com/reports/payout-reconciliation
related:
  - Bank reconciliations buried under hundreds of unmatched transactions | /discovery/bank-reconciliations-buried-under-unmatched-transactions/
  - When each system maps the chart of accounts differently | /discovery/chart-of-account-mappings-differ-across-source-systems/
  - Month-end close depends on dozens of manual spreadsheet reconciliations | /discovery/month-end-close-depends-on-manual-spreadsheet-reconciliations/
summary: Each gateway deposit bundles hundreds of orders, net of fees, refunds and chargebacks. How a clearing account per gateway and imported settlement detail make payouts reconcile themselves.
layout: plain
---
An online homeware retailer in Cape Town takes payment by card, instant EFT and buy-now-pay-later through two payment gateways, and also sells in a physical store with a card machine. Each gateway pays out to the business bank account every few days. A single deposit of a few tens of thousands of rand might represent two hundred orders, less refunds, less gateway fees, less a chargeback from last month. The bank statement shows one line with a gateway name and a payout number. The online store shows the orders. The accounting system shows the invoices. Every week the bookkeeper downloads a report from each gateway, opens it next to the bank statement and works out which orders each payout covers, then posts the fees by hand. When the totals differ by a few hundred rand, the investigation can take an afternoon.

The gateways are working as designed. The problem is that their settlements reach finance as net lumps with no automatic link to the sales they represent.

## The problem in plain language

Payment gateways collect money from many customers, deduct their fees, refunds and disputes, and pay the net balance to the merchant in batches. Finance has to turn each batch back into its parts: which orders were paid, what fees were charged, which refunds and chargebacks were deducted. Without an automated link, that matching is done by hand from downloaded reports, every payout, for every gateway.

The symptoms are a growing gap between sales and receipts that nobody can explain quickly, gateway fees posted late or in one lump, customer orders that look unpaid in the ledger, and month-end receivables that include sales the gateway has already settled.

## What finance teams are actually trying to solve

Finance teams search for "payment gateway reconciliation", "how to reconcile payouts to orders" or "record gateway fees in accounting". What they want is for each payout to arrive in the books already broken down into sales, refunds, fees and disputes, matched to the orders and invoices it covers, so the bank line clears automatically and only true exceptions need a person.

## Evidence and system mechanism

Gateways hold the detail; the question is whether finance uses it. Stripe's developer documentation on [payout reconciliation](https://docs.stripe.com/payouts/reconciliation) is a clear public example of how this works. It explains that automatic payouts can include funds from many transactions, and that every movement in or out of the account creates a balance transaction, typed as a charge, refund, fee or payout. Filtering balance transactions by payout ID lists exactly what one payout contains. The same page notes that where the merchant controls payout timing manually, the gateway cannot identify which transactions a payout includes, and reconciliation becomes the merchant's job.

Stripe's [payout reconciliation report](https://docs.stripe.com/reports/payout-reconciliation) shows the report-based route. The itemised export lists every payment, refund, dispute and fee in each payout with gross, fee and net amounts, and can include custom metadata such as an order number so transactions can be matched to the accounting system. The documentation warns that the report groups payouts by when they affect the gateway balance, not when they arrive in the bank, and advises matching on the payout ID rather than on dates.

Gateways used by South African merchants differ in their reports and interfaces, but the principle is the same: the settlement detail exists, and reconciliation becomes routine when it flows into the accounting system with an order reference attached.

## Problem owner and why it becomes urgent

The owner is the financial manager or bookkeeper, with the e-commerce or operations manager as counterpart; the CFO or owner-manager holds the budget. ERP change is a common trigger: moving to new accounting software, or connecting the online store to it, raises the question of how gateway settlements will be posted. Others include adding a second gateway or a new payment method, a jump in order volume over a sales season, a chargeback dispute that exposes weak records, and an auditor asking how online sales are reconciled to cash.

## The economic consequence

The visible cost is bookkeeping time that grows with every order. The less visible costs are fees that go unchecked, because nobody compares the fees charged with the agreed rates, refunds and chargebacks that are never matched back to the original sale, and customer accounts that show unpaid orders when the gateway has already settled them. Sales figures and cash receipts drift apart, and management cannot tell whether the gap is timing, fees or lost money. The related problem of bank receipts without references is covered in [customer payments that arrive without the references needed to match them](/discovery/customer-payments-arrive-without-the-references-needed-to-match-them/).

## The root cause

The root cause is a missing integration. The online store, the gateway and the accounting system each hold part of the picture, but nobody designed how settlement detail moves into the ledger. Order numbers are not passed to the gateway as metadata, so even the detailed report cannot be matched to invoices. Gateway fees have no account and no rule. The gateway is treated as if it were the bank, so finance tries to match orders directly to bank lines and skips the clearing step in between. The guidance on [APIs, webhooks and integrations](/insights/apis-webhooks-and-integrations-what-business-leaders-actually-need-to-know/) explains the building blocks for joining these systems.

## A practical intervention

Treat each gateway as its own clearing account. Post sales to a gateway clearing account as orders are paid, post fees, refunds and disputes from the gateway's detail, and post each payout as a transfer from clearing to the bank. The clearing balance should equal what the gateway owes you.

Pass your order number to the gateway. Make sure each payment carries the order or invoice number as a reference or metadata field, so settlement reports can be matched to your records.

Import settlement detail, not just bank lines. Use the gateway's itemised report or API to bring each payout's breakdown into the accounting system, either through an existing connector or a small integration.

Match payouts by payout ID. Use the payout reference on the bank line to clear the matching transfer, rather than trying to match on dates or amounts.

Check fees against your agreement. Once fees are posted per transaction, compare them each month with the rates you agreed with each gateway.

## Diagnostic questions

- Does each gateway have its own clearing account in your ledger?
- Do your gateway payments carry your order or invoice number?
- How long does it take to explain the contents of one payout?
- Are gateway fees posted per payout, or in one monthly lump?
- When did someone last compare gateway fees with the agreed rates?

## What good looks like

Each gateway has a clearing account whose balance matches what the gateway holds. Every payout arrives in the books broken down into sales, refunds, fees and disputes, linked to orders. The bank line clears against the payout reference automatically. Fees are visible per transaction and checked against the agreement. The bookkeeper reviews exceptions, and the monthly sales-to-cash reconciliation takes minutes rather than days.

## Where Mellorca fits

Mellorca helps online and omnichannel businesses design the clearing-account model and connect their store, gateways and accounting system so settlement detail flows into the ledger, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading sits under our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic.

## Practical next actions

1. Pick one recent payout from each gateway and time how long it takes to explain it fully.
2. Set up a separate clearing account for each gateway and agree the posting rules for sales, fees, refunds and disputes.
3. Confirm that your store passes order numbers to each gateway as a reference or metadata field.
4. Choose a connector or small integration that imports each gateway's itemised settlement detail into the ledger.
5. Match bank lines to payouts using the payout reference rather than dates or amounts.
6. Compare one month of posted gateway fees with the rates in each gateway agreement.

## Common questions

### Why not just match orders straight to the bank deposit?

Because one deposit covers many orders, less fees, refunds and disputes. A clearing account per gateway lets each part be posted and checked separately, and the deposit then clears a single transfer.

### Do we need a developer to fix this?

Not always. Many accounting systems and online stores offer connectors that import gateway settlements. A small custom integration is only needed when no connector covers your gateway or your data.

### What about card machines in a physical store?

The same model applies. Card settlements from an in-store terminal are also batched and net of fees, so they benefit from their own clearing account and a settlement report matched to daily sales.

*Method note: the retailer in this article is illustrative and not drawn from a specific client. Stripe's documentation is used as a well-documented public example of how gateway payouts are itemised; it is not a recommendation of any provider, and other gateways offer different reports and interfaces. No time or cost savings are claimed.*
