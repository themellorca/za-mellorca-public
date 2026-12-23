---
hub: discovery
record_id: DISC-220
slug: renewal-deals-created-in-the-crm-only-weeks-before-expiry
title: Renewal deals created too late to be worked properly
description: When renewal deals depend on someone noticing an end date, they appear weeks before expiry. How to create them automatically when the original contract is won.
lead: When renewal deals depend on someone noticing an end date, they appear weeks before expiry. How to create them automatically when the original contract is won.
category: Sales Operations & CRM
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Sales Operations & CRM
problem_domain: Sales Operations & CRM
problem_owner: Sales operations or revenue operations lead
budget_owner: Sales director, chief revenue officer or CFO
sources:
  - Create records with workflows | https://knowledge.hubspot.com/workflows/create-records-with-workflows
  - Use delays in workflows | https://knowledge.hubspot.com/workflows/use-date-delays
related:
  - Salespeople update the CRM only before forecast meetings | /discovery/why-crm-updates-happen-only-before-forecast-meetings/
  - CRM required fields create admin without improving decisions | /discovery/why-crm-required-fields-add-admin-without-better-sales-decisions/
  - Why sales handoffs to implementation differ from one deal to the next | /discovery/why-sales-handoffs-to-implementation-differ-from-one-deal-to-the-next/
summary: When renewal deals depend on someone noticing an end date, they appear weeks before expiry. How to create them automatically when the original contract is won.
layout: plain
---
A facilities services company in Cape Town sells two-year cleaning and hygiene contracts to office parks and hospitals. When a contract is won, the deal closes in the CRM and the contract goes to a shared drive. The renewal deal is created by hand when an account manager notices that a contract is ending, usually because the customer's procurement team has sent out a request for quotation. For a hospital group whose procurement cycle runs four to six months, the renewal deal appeared in the CRM eight weeks before expiry. By then the tender specification had been written without input from the company, and the account manager was responding to someone else's terms.

The renewal existed in the contract from the day it was signed. It existed in the CRM only when somebody remembered.

## The problem in plain language

For businesses that sell fixed-term contracts, every won contract carries a future sales opportunity: the renewal. If the renewal is created as a CRM deal only when a person thinks of it, it arrives late, unevenly and sometimes not at all. Late creation means the renewal is invisible in forecasts and account plans until it is urgent, and no task prompts anyone to prepare.

The signs are renewal deals with close dates only weeks away, renewal revenue that appears in the forecast suddenly, contracts that roll over or lapse without a deal ever being created, and account managers who keep personal lists of contract end dates.

## What sales leaders are actually trying to solve

Sales directors and revenue operations leads want every renewal to exist as a deal from the moment the original contract is won, with the right end date, value and owner, and with preparation work triggered at a lead time that suits the customer. The broader case for starting renewal conversations earlier is made in [why sales teams start customer renewal conversations too late](/discovery/why-sales-teams-start-customer-renewal-conversations-too-late/). This article deals with the mechanics: how and when the renewal record itself gets created.

## How a CRM can create renewal deals automatically

Most CRMs can do this without specialist quoting software. HubSpot's guide to [creating records with workflows](https://knowledge.hubspot.com/workflows/create-records-with-workflows) explains that a workflow can create a new deal, that the deal name and the deal pipeline and stage are required, and that setting the close date and amount is recommended. The new deal is associated with the record that triggered the workflow by default, and its owner defaults to that record's owner, with options to choose a specific user instead.

Timing can then be driven by a date on the record. HubSpot's guide to [using date delays in workflows](https://knowledge.hubspot.com/workflows/use-date-delays) describes pausing a workflow until a date property, with the next action performed on the date, a set number of days before it, or after it. Combined, these features let a business create the renewal deal when the contract is won and then raise preparation tasks a fixed number of days before the contract end date.

The same pattern can be built in other CRMs with their own workflow or automation tools. What matters is that the contract end date exists as a proper date field on the CRM record, not as text in a note or a date inside a PDF.

## Why this becomes urgent

Low CRM adoption often hides the gap, because renewals managed in personal lists look fine until someone leaves. Triggers include a large customer lost at renewal, an account manager resigning with the only list of end dates, a move to multi-year contracts, or a finance team asking for predictable recurring revenue. Contract data retyped between systems, discussed in [contract details typed again into the CRM and the ERP](/discovery/contract-details-typed-again-into-the-crm-and-the-erp/), adds errors to end dates and values.

## The economic consequence

Renewals created late lose leverage. The customer may already have specified a tender, approached competitors or budgeted for a different price. Price increases arrive without time to show value. Forecasts understate recurring revenue until the last minute, which weakens cash and staffing plans. Contracts that roll over without review may keep old pricing for another term, and contracts that lapse quietly stop revenue without anyone deciding to let them go.

## The root cause

The root cause is that renewal creation depends on memory rather than on an event. The event already exists: the original deal closing as won. But the contract end date is not captured as a field at that moment, so no automation can act on it. A second cause is a single fixed reminder, such as ninety days, applied to every customer, regardless of how long their procurement takes. A third is unclear ownership: nobody decided whether renewals belong to the original seller, an account manager or a renewals team.

## A practical intervention

Capture the end date at close. Make contract start date, end date and term required fields when a deal is closed as won. Take them from the signed contract, not from memory.

Create the renewal deal at close. Use a workflow to create the renewal deal straight away, in a renewals stage, with the close date set to the contract end date, the current value as a starting amount, and the account manager as owner.

Set lead times by customer type. Agree how many days before expiry preparation should start for each segment: perhaps sixty days for small customers on monthly terms and six months for public-sector or hospital groups with formal tenders. Store the lead time on the account and trigger tasks from it.

Backfill existing contracts once. Load end dates for every active contract and create renewal deals for those without one. This also reveals contracts nobody was tracking.

Review monthly. Report renewals due in the next two quarters with no activity, and renewals closing within thirty days still in an early stage.

## Diagnostic questions

- Is the contract end date a required date field when a deal is closed as won?
- How many active contracts have no renewal deal in the CRM?
- On average, how many days before expiry are renewal deals created today?
- Does your renewal lead time differ for customers with long procurement cycles?
- Who owns a renewal when the original seller has moved on?

## What good looks like

Every won contract creates its renewal deal the same day, with the correct end date and owner. Preparation tasks start at a lead time suited to the customer. Forecasts show renewal revenue for the next year, not the next month. A monthly report catches renewals that are drifting, and no contract ends without a recorded decision.

## Where Mellorca fits

Mellorca helps businesses capture contract dates at close, build renewal workflows and backfill existing contracts into the CRM, through [business automation and AI workflows](/services/business-automation-ai-workflows/). Related reading sits under our [sales and customer operations](/topics/sales-and-customer-operations/) topic.

## Practical next actions

1. List active customer contracts and check how many have a renewal deal in the CRM.
2. Make contract start date, end date and term required when deals close as won.
3. Build a workflow that creates the renewal deal at close with the end date as its close date.
4. Agree renewal lead times by customer segment and trigger preparation tasks from them.
5. Backfill end dates and renewal deals for all existing contracts.
6. Set up a monthly report of upcoming renewals with no recent activity.

## Common questions

### Should the renewal deal really be created on the day the contract is won?

Yes, in most cases. Creating it at close means it is never forgotten and appears in longer-range forecasts. Preparation tasks can still wait until the agreed lead time.

### What value should a new renewal deal carry?

Start with the current contract value and update it as the renewal approaches. Some businesses also record an expected uplift separately so forecasts stay honest.

### Do we need special renewal software to do this?

Usually not. Most CRMs can create a deal from a workflow and trigger tasks from a date field. Specialist tools help when contracts have many line items or frequent amendments.

*Method note: this article uses one CRM vendor's documentation to illustrate creating renewal deals and date-based tasks with workflows. Other CRMs offer similar automation. The scenario is illustrative.*
