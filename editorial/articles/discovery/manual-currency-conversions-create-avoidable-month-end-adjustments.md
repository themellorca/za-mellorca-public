---
hub: discovery
record_id: DISC-139
slug: manual-currency-conversions-create-avoidable-month-end-adjustments
title: Manual currency conversions that create avoidable month-end adjustments
description: Foreign invoices converted to rand in a spreadsheet leave the ledger unable to revalue balances or explain exchange differences. How to set up currencies, rates and revaluation properly.
lead: Foreign invoices converted to rand in a spreadsheet leave the ledger unable to revalue balances or explain exchange differences. How to set up currencies, rates and revaluation properly.
category: Finance Close & Reconciliation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance Close & Reconciliation
problem_domain: Finance Close & Reconciliation
problem_owner: Financial manager or financial controller
budget_owner: CFO
sources:
  - Update currency exchange rates - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/finance-how-update-currencies
  - IFRS - IAS 21 The Effects of Changes in Foreign Exchange Rates | https://www.ifrs.org/issued-standards/list-of-standards/ias-21-the-effects-of-changes-in-foreign-exchange-rates/
related:
  - Month-end close depends on dozens of manual spreadsheet reconciliations | /discovery/month-end-close-depends-on-manual-spreadsheet-reconciliations/
  - Month-end close tasks that live in personal checklists | /discovery/close-tasks-tracked-in-personal-checklists/
  - Fixed-asset purchases that never flow from procurement to the register | /discovery/fixed-asset-additions-that-never-flow-from-procurement-to-the-asset-register/
summary: Foreign invoices converted to rand in a spreadsheet leave the ledger unable to revalue balances or explain exchange differences. How to set up currencies, rates and revaluation properly.
layout: plain
---
A Cape Town importer of food-service equipment buys from suppliers in Italy, Germany and China, and sells some ranges on to customers in Namibia and Botswana. The accounting system can hold foreign-currency invoices, but the team never set it up that way. Instead, the creditors clerk looks up a rate on a bank website, converts each supplier invoice to rand in a spreadsheet and posts the rand amount. When the supplier is paid weeks later, the bank applies its own rate, and the difference is posted to a sundry account. At month-end the financial manager revalues the open foreign balances in another spreadsheet and posts one journal. Each quarter the auditors ask for the workings behind the foreign exchange line, and each quarter someone spends a day rebuilding them.

None of this is careless. It is a workable routine that grew up when the business had two foreign suppliers. It stops being workable when it has twenty.

## The problem in plain language

Foreign-currency amounts are converted to rand by hand, outside the accounting system, and only the rand result is posted. Because the system never holds the original currency amount, it cannot revalue open balances, cannot calculate the realised difference when an invoice is paid, and cannot show which rate was used and why. Finance then corrects the effects with manual adjustments: exchange differences parked in sundry accounts, month-end revaluation journals, and corrections when the rate used on the invoice turns out to be wrong or out of date.

## What finance teams are actually trying to solve

The search phrases are practical: "how to handle foreign currency invoices", "exchange rate differences on supplier payments", "month-end forex revaluation". Underneath, finance wants the system to record each transaction in its own currency, convert it at a controlled rate, and work out gains and losses on its own, so that month-end adjustments become a review rather than a rebuild.

## Evidence and system mechanism

The accounting rules set the frame. The IFRS Foundation's summary of [IAS 21, The Effects of Changes in Foreign Exchange Rates](https://www.ifrs.org/issued-standards/list-of-standards/ias-21-the-effects-of-changes-in-foreign-exchange-rates/) says the standard covers how an entity accounts for foreign-currency transactions and that its main issues are which exchange rate to use and how to report the effects of rate changes. A transaction recorded only in rand loses the information needed to answer either question later.

Accounting software is built to keep that information. Microsoft's article on [updating currency exchange rates](https://learn.microsoft.com/en-us/dynamics365/business-central/finance-how-update-currencies) in Business Central walks through the mechanism. Currency codes are set up for each currency the business trades in, and foreign customers, vendors and bank accounts carry a default currency. The rates table supplies the default rate for new documents according to the date. Because rates move, the article notes that amounts converted and posted in local currency can become incorrect unless they are adjusted periodically, and the exchange rate adjustment job revalues open customer, vendor and bank entries and posts unrealised gains or losses. Its worked example follows a foreign invoice through a month-end adjustment, the reversal of that unrealised amount at payment, and the posting of the realised loss at the bank's actual rate. The article also says that bank rates always differ from official rates, and that an automatic rate service updates the table but does not change entries already posted.

Other systems work the same way in principle. The adjustment logic only works if the transaction was recorded in its original currency in the first place.

## Problem owner and why it becomes urgent

The owner is the financial manager or financial controller; the CFO usually holds the budget for any system change. The common trigger is an ERP change: a move to new accounting software, or an upgrade, forces the question of whether foreign-currency handling is set up properly or carried over as a manual workaround. Other triggers are growth in foreign suppliers or export customers, a sharp move in the rand that makes the adjustments material, and audit questions about the support for exchange differences.

## The economic consequence

The labour cost is the clerk's conversions, the month-end revaluation spreadsheet and the audit rebuild. The financial cost is less visible. When exchange differences are lumped into one sundry account, management cannot see whether the business is losing money to currency moves, to timing of payments, or to the margin its bank builds into rates. That last point is a separate question covered in [why foreign-currency payment costs go unanalysed](/discovery/foreign-currency-payment-costs-nobody-analyses-by-route/). Errors also creep into pricing and margin reports, because stock and cost of sales carry rand values based on whatever rate the clerk used that day.

## The root cause

The root cause is set-up, not effort. Currency codes, default currencies on supplier and customer records, rate maintenance and gain and loss accounts were never configured, or were configured and then bypassed because someone found it quicker to post rand amounts. There is no rule saying which rate source the business uses, so each person picks one. And there is no owner for the rates table, so even where the system could do the work, the rates are missing or stale. A related downstream symptom, corrections after invoices are issued, is described in [why tax and currency corrections keep happening after invoices are issued](/discovery/why-tax-and-currency-corrections-keep-happening-after-invoices-are-issued/).

## A practical intervention

Set up currencies properly. Create a currency code for each currency you trade in, assign default currencies to foreign suppliers, customers and bank accounts, and set the realised and unrealised gain and loss accounts.

Choose one rate source and one owner. Decide which published rate the business uses for documents and for month-end revaluation, write it down, and make one person responsible for keeping the rates table current. Use an automatic rate service if your system supports one.

Post in the original currency. Enter foreign invoices and payments in their own currency so the system can calculate realised differences at payment. Stop converting in spreadsheets.

Run the revaluation in the system. Replace the month-end revaluation workbook with the system's adjustment routine, preview the result, and keep the report as audit support.

Clear the sundry account. Analyse what has accumulated in the exchange-difference or sundry account, reclassify it, and close the route by which new amounts arrive there.

## Diagnostic questions

- Are your foreign supplier invoices recorded in their original currency, or only in rand?
- Who maintains the exchange rates your system uses, and from which source?
- Is your month-end revaluation done by the system or in a spreadsheet?
- Can you separate realised from unrealised exchange differences in last quarter's results?
- How long would it take to show an auditor which rate was used on a given invoice?

## What good looks like

Every foreign transaction is held in its original currency and converted at a rate from an agreed source, kept current by a named person or an automated service. The system revalues open balances at month-end and calculates realised differences at payment. Exchange gains and losses are posted to dedicated accounts and can be explained line by line. Finance reviews the adjustments rather than calculating them.

## Where Mellorca fits

Mellorca helps businesses configure multi-currency handling in the accounting systems they already use, and design the rate maintenance and month-end routine around it, through [digital operations improvement](/services/digital-operations-improvement/). Related reading sits under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic, including [how to reduce spreadsheet-based reconciliation](/insights/how-to-reduce-spreadsheet-based-reconciliation/).

## Practical next actions

1. List every currency the business buys or sells in and check whether each has a currency code in the system.
2. Set default currencies on foreign suppliers, customers and bank accounts, and confirm the gain and loss accounts.
3. Agree one rate source for documents and for month-end, and name the person who maintains the rates table.
4. From the next month, post all foreign invoices and payments in their original currency.
5. Run the month-end revaluation in the system, preview it, and retire the revaluation spreadsheet.
6. Analyse and reclassify the balance in any sundry account used for exchange differences.

## Common questions

### Does a small importer really need multi-currency set up in its accounting system?

If foreign invoices stay open across a month-end, yes. Without the original currency amount, the system cannot revalue the balance or calculate the gain or loss on payment, so finance ends up doing it by hand.

### Which exchange rate should we use?

That is a policy decision to agree with your auditors and tax adviser. What matters operationally is that one source is chosen, written down and applied consistently by the system.

### Will an automatic exchange-rate feed fix old transactions?

No. A rate feed keeps future rates current, but it does not change entries that have already been posted. Historical balances need to be revalued through the adjustment routine or corrected once.

*Method note: the importer in this article is illustrative and not drawn from a specific client. The description of IAS 21 is taken from the IFRS Foundation's summary page, and the system mechanism from one accounting vendor's documentation; other systems offer similar features. This article does not give accounting or tax advice on rate selection, and no savings figures are claimed.*
