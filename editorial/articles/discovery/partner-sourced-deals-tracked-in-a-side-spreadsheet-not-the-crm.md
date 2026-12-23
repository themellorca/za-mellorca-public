---
hub: discovery
record_id: DISC-215
slug: partner-sourced-deals-tracked-in-a-side-spreadsheet-not-the-crm
title: Partner-sourced deals tracked in a side spreadsheet instead of the CRM
description: Reseller and referral deals that live in a channel manager's file cause conflicts, fee disputes and blind forecasts. How to register and tag them in the CRM.
lead: Reseller and referral deals that live in a channel manager's file cause conflicts, fee disputes and blind forecasts. How to register and tag them in the CRM.
category: Sales Operations & CRM
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Sales Operations & CRM
problem_domain: Sales Operations & CRM
problem_owner: Channel or partner manager, with the sales operations lead
budget_owner: Sales director or chief revenue officer
sources:
  - Oracle Partner Management Vendor User Guide | https://docs.oracle.com/cd/E18727_01/doc.121/e13588/T317305T317314.htm
  - Co-sell with Microsoft sales teams and partners overview - Partner Center | https://learn.microsoft.com/en-us/partner-center/referrals/co-sell-overview
related:
  - Salespeople update the CRM only before forecast meetings | /discovery/why-crm-updates-happen-only-before-forecast-meetings/
  - Forecast categories adjusted in a spreadsheet instead of the CRM | /discovery/forecast-category-overrides-made-in-spreadsheets-outside-the-crm/
  - Sales activity metrics that reward volume instead of deal progress | /discovery/sales-activity-metrics-that-reward-volume-instead-of-deal-progress/
summary: Reseller and referral deals that live in a channel manager's file cause conflicts, fee disputes and blind forecasts. How to register and tag them in the CRM.
layout: plain
---
A security systems company in Johannesburg sells directly to large customers and through a network of installers and IT resellers who introduce smaller clients. Direct deals live in the CRM. Partner-introduced deals live in a shared spreadsheet kept by the channel manager, with a tab per partner and a column for the referral fee. One month, a direct representative and a reseller both quote the same logistics customer for the same warehouse, at different prices. Neither knew about the other. The customer is confused, the partner is angry, and the business ends up paying a referral fee on a deal its own representative believes he won.

The spreadsheet was not a bad idea when there were three partners. It became one when partner deals started to matter.

## The problem in plain language

Many South African businesses sell partly through others: resellers, installers, consultants, distributors or referral partners. Those partner-sourced deals often start outside the CRM, in email, WhatsApp messages and a channel manager's spreadsheet, because partners do not have CRM access and the sales process was designed for direct selling. The result is a second, invisible sales process running beside the real one.

The signs are familiar: conflicts where direct and partner teams chase the same customer, disputes about who introduced a deal, referral fees calculated by hand at month end, forecasts that leave out partner deals or count them twice, and no clear view of which partners actually produce revenue.

## What sales leaders are actually trying to solve

Sales directors and channel managers want every partner-sourced deal visible in the same CRM as direct deals, tagged with the partner who brought it, checked against existing customers and open deals, and followed through the same stages to a result. They also want partner credit and fees calculated from the record rather than negotiated from memory.

## How larger vendors handle partner deals

Enterprise vendors solved this problem long ago with deal registration, and their documentation shows the parts worth copying at smaller scale. Oracle's documentation on [deal registration](https://docs.oracle.com/cd/E18727_01/doc.121/e13588/T317305T317314.htm) describes partners submitting opportunities with customer, contact, product and amount details, in return for a commitment that the vendor will not compete directly on the deal. A submitted registration is routed to an approver, who checks for duplicate deals and existing customer records before approval. Once approved, an indirect opportunity is created and routed to the partner who registered it, and status changes are logged.

Microsoft's partner programme takes a similar view of visibility. Its [co-sell overview](https://learn.microsoft.com/en-us/partner-center/referrals/co-sell-overview) describes several kinds of shared opportunity, including a private deal, where a partner shares what it is independently working on so that it is reflected in Microsoft's reporting for analysis and forecasting.

A small business does not need a partner portal to use these ideas. The essentials are a short registration step, a duplicate check against existing customers and open deals, a clear decision recorded on the deal, and a partner field that follows the deal to its result.

## Why this becomes urgent

Low CRM adoption across the wider sales team often hides the issue until partner volumes grow. Triggers include adding more partners, a first serious channel conflict, a partner disputing a fee, a plan to change partner incentives, or a board asking what share of revenue comes through partners. Overlap between territories and channels, described in [who owns this lead when territories and channels overlap](/discovery/who-owns-this-lead-when-territories-and-channels-overlap/), becomes sharper once partner deals are counted.

## The economic consequence

Channel conflict costs margin and trust: two quotes to the same customer usually mean a discounted price and an unhappy partner. Fees paid on disputed or duplicated deals are money lost. Forecasts that miss partner deals understate revenue, while those that count them twice overstate it. And without partner-level results, the business cannot tell which partners deserve investment and which cost more in support than they bring in. The admin cost is real too: a channel manager spending days each month reconciling the spreadsheet with invoices.

## The root cause

The root cause is that the CRM was set up for direct selling only. There is no partner field, no stage for registration and approval, no rule for what happens when a partner registers a customer already in the CRM, and no way for partners to submit deals without a full licence. So the channel manager built a workaround. A second cause is that partner fees and credit rules were never written down, which pushes them into conversations rather than records. A third is that duplicate customer records, discussed in [duplicate CRM accounts that split a customer's history](/discovery/duplicate-crm-accounts-that-split-a-customers-history-in-two/), make conflicts hard to detect even when deals are captured.

## A practical intervention

Add partner fields to the deal. At minimum, a partner account, a deal source of direct or partner, and a registration status. Make the partner field required when the source is partner.

Create a simple registration route. A web form or shared mailbox that the channel manager turns into a CRM deal within one working day is enough to start. Ask for the customer, contact, product interest and estimated value.

Check before accepting. Before approving a registration, search for the customer and any open deals. Record the decision and reason on the deal, and tell the partner.

Write the credit and fee rules. Agree how long a registration stays valid, what happens when a direct representative is already engaged, and how fees are calculated. Then calculate fees from closed deals carrying the partner field.

Migrate the spreadsheet once. Load open partner deals into the CRM, resolve conflicts found during the load, and stop maintaining the file. The approach in [turning side spreadsheets into CRM improvements](/insights/turning-side-spreadsheets-into-crm-improvements/) applies directly.

## Diagnostic questions

- Can you see every open partner-sourced deal in the CRM today?
- How many conflicts between direct and partner teams happened in the last year?
- Are partner fees calculated from CRM records or from a separate file?
- Do you have written rules for registration validity and partner credit?
- Do you know revenue and win rate by partner?

## What good looks like

Partner deals enter the CRM through a short registration step, are checked against existing customers and deals, and follow the same stages as direct deals. Every deal shows its source and partner. Conflicts are caught at registration rather than at the customer. Fees are calculated from closed deals, and leadership can compare partners on results.

## Where Mellorca fits

Mellorca helps businesses add partner fields and registration routes to their CRM, migrate side spreadsheets and set up partner reporting, through [systems implementation and integration](/services/systems-implementation-integration/). More reading is collected under our [sales and customer operations](/topics/sales-and-customer-operations/) topic.

## Practical next actions

1. List every place partner deals are tracked today, including spreadsheets, inboxes and chat groups.
2. Add partner account, deal source and registration status fields to the CRM deal.
3. Set up a simple registration form or mailbox and a one-day target to turn submissions into deals.
4. Write one page of rules for registration validity, conflicts and partner fees.
5. Load open partner deals into the CRM and resolve conflicts found during the load.
6. Build a monthly report of revenue, open value and win rate by partner.

## Common questions

### Do partners need CRM licences?

Not to start. A registration form or mailbox handled by the channel manager keeps partner deals in the CRM without giving partners access. A partner portal can come later if volumes justify it.

### What if a partner registers a customer we already sell to?

Check for existing customers and open deals before accepting the registration. Your written rules should say how such cases are decided, and the decision should be recorded on the deal.

### How long should a deal registration stay valid?

Set a fixed period that matches your typical sales cycle and allow extensions when the partner shows progress. Expired registrations should return to open status.

*Method note: this article uses enterprise vendor documentation on deal registration and partner co-selling to illustrate controls that smaller businesses can adapt. The scenario is illustrative and no conflict or revenue figures are claimed.*
