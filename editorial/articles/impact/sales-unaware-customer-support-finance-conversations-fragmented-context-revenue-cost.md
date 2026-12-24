---
hub: impact
record_id: CPS-314
slug: sales-unaware-customer-support-finance-conversations-fragmented-context-revenue-cost
title: Selling Blind: When Sales Cannot See a Customer's Support or Account Issues
description: Salespeople who cannot see open complaints, overdue balances or pending credit notes walk into renewals and upsell calls unprepared, damaging trust and wasting effort on deals that were never going to close.
lead: Salespeople who cannot see open complaints, overdue balances or pending credit notes walk into renewals and upsell calls unprepared, damaging trust and wasting effort on deals that were never going to close.
category: Sales and Revenue
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Sales and Revenue
commercial_domain: Sales and Revenue
primary_pain: Salespeople cannot see open support cases, complaints, overdue balances or billing disputes before they contact customers
primary_cost_mechanism: Renewal and upsell revenue lost through badly timed offers, churn not anticipated, selling time spent on accounts that cannot buy, and credit exposure from orders taken on accounts in arrears
sources:
  - Timeline Overview for Users - Power Apps | https://learn.microsoft.com/en-us/power-apps/user/add-activities
  - Dynamics 365 App for Outlook Overview (Dynamics 365 apps) | https://learn.microsoft.com/en-us/dynamics365/outlook-app/overview
related:
  - Customer Notes Everywhere: The Cost of Incomplete Sales Information | /impact/customer-notes-scattered-emails-messages-notebooks-incomplete-sales-information-cost/
  - Every Proposal From a Blank Page: The Payroll Cost of Repetitive Sales Admin | /impact/salespeople-writing-proposals-from-scratch-repetitive-sales-administration-payroll-cost/
  - No Reliable View of Future Sales: The Cash-Flow Cost of Guessing | /impact/no-reliable-view-of-future-sales-poor-pipeline-visibility-cash-flow-planning-cost/
summary: Salespeople who cannot see open complaints, overdue balances or pending credit notes walk into renewals and upsell calls unprepared, damaging trust and wasting effort on deals that were never going to close.
layout: plain
---
## The upsell call that went wrong

A key-account manager at a Johannesburg office-equipment dealer phones a long-standing customer to propose an upgrade to a larger printer fleet. The customer's operations manager is cold. Two of the current machines have been out of service for a week, there are three open support tickets, and the customer's finance team has been disputing a billing error with the dealer's accounts department for a month. The salesperson knew none of this. The proposal is declined, and the customer mentions that a competitor has been in touch.

## One customer, three conversations

In most growing businesses, customers talk to at least three teams. Sales handles quotes and renewals, a support or service desk handles faults and requests, and finance handles invoices, statements, credit limits and disputes. Each team keeps its own record in its own system: a CRM for sales, a helpdesk or shared mailbox for support, and the accounting package for finance. Each record is accurate for its own purpose. None of them gives the salesperson the full picture before picking up the phone.

The technology to fix this is widely available. Microsoft's documentation on the [timeline in Dynamics 365 and Power Apps](https://learn.microsoft.com/en-us/power-apps/user/add-activities) describes a single stream on the customer record showing emails, appointments, phone calls, tasks and notes, with filters for activity types that include case resolutions and service conversations. The [Dynamics 365 App for Outlook](https://learn.microsoft.com/en-us/dynamics365/outlook-app/overview) lets staff link an email or meeting to an account, opportunity or case so it appears in that history. These features only help when support and finance activity actually reaches the record sales uses, which in many businesses it does not.

## Symptoms sales managers recognise

- Salespeople learn about service problems from the customer, in the middle of a sales conversation.
- Renewal and upsell offers are made to customers who are on credit hold or disputing an invoice.
- Sales promises fast delivery while finance has stopped supply on the account.
- Different staff contact the same customer on the same day about unrelated matters, with no awareness of each other.
- Salespeople phone colleagues in support and accounts before important calls, when they remember to.

## From missing context to lost revenue

The costs below are illustrative, based on the assumptions given; they are not a benchmark for any business.

### Deals damaged by bad timing

A proposal made while a customer is frustrated has a lower chance of success and can harm the relationship beyond the single deal. Suppose a business with 200 active accounts makes 60 expansion or renewal offers a year, and ten of them land while an unresolved complaint or dispute is open. If half of those ten would have succeeded with better timing and an average deal value of R80,000, the business loses about R400,000 of revenue in a year.

### Churn that sales did not see coming

Open tickets and payment disputes are often early signs that a customer is unhappy. When the account owner cannot see them, nobody steps in. Losing even two accounts a year worth R150,000 each in annual revenue, where earlier attention might have saved them, costs R300,000 a year, and more over the life of those relationships.

### Effort spent on accounts that cannot buy

Preparing quotes for customers on credit hold wastes selling time and creates friction with finance. If a salesperson spends four hours a month on proposals that finance will not approve, at an assumed R300 an hour loaded cost, a team of six loses about R86,000 a year.

### Credit risk taken on unknowingly

New orders taken from accounts already in arrears increase exposure to bad debt. This connects to the cost of [acting late on customers who are becoming payment risks](/impact/customers-becoming-payment-risks-late-action-overdue-accounts-cost/).

## Why the gap persists

Each system was chosen by the team that uses it. Integrating the helpdesk and accounting package with the CRM feels like an IT project with no clear owner. Finance is cautious about exposing balances widely, and support worries that salespeople will interfere with tickets. Meanwhile the salespeople compensate with phone calls and memory, which works until the business grows or a key person leaves. Related live pieces describe [departments keeping separate customer records](/impact/departments-separate-customer-records-financial-impact/) and [service teams missing the customer's history](/impact/service-teams-cannot-see-customer-full-history-inconsistent-support-cost/); this is the same fragmentation seen from the sales seat, where its cost is measured in deals and renewals.

## The commercial trigger point

The prompt to act is often a lost renewal with a large customer that turns out to have had a long complaint history, a sale booked to an account already on stop, or a customer saying they are tired of being sold to while their problems remain unsolved.

## What better looks like

Before any important customer conversation, the account owner can see, on one screen, open support cases and their age, recent complaints, current balance and overdue amount, credit status and any open disputes or credit notes. This does not require every team to work in the same application. It requires a few agreed data points flowing into the record sales uses, through a standard connector where one exists or a simple integration where it does not. Finance decides which figures are shown and to whom. Simple rules prompt the account owner when a key customer logs a serious complaint or goes into arrears. Our [sales and customer operations](/topics/sales-and-customer-operations/) material covers the broader customer picture, and [systems implementation and integration](/services/systems-implementation-integration/) is where these connections are usually built.

## Practical next actions

1. **List the facts sales needs before a call.** Typically open cases, overdue balance, credit status and open disputes.
2. **Find where each fact lives today.** Note the system, the owner and whether a standard connector to your CRM exists.
3. **Agree visibility rules with finance and support.** Decide what salespeople may see and what stays restricted.
4. **Bring the agreed data onto the customer record.** Start with a summary field or timeline entries rather than full ticket or ledger detail.
5. **Add simple alerts.** Notify the account owner when a key account opens a high-priority case or moves into arrears.
6. **Make a pre-call check part of the sales routine.** Include it in renewal and upsell preparation.

## Common questions

### Do we need one system for sales, support and finance?

Usually not. Sharing a few key facts between the systems you already have, through connectors or a simple integration, gives sales most of the context it needs.

### Is it safe to show salespeople financial information about customers?

It can be, if finance decides which figures are visible and to which roles. Many businesses show only status indicators, such as on hold or overdue, rather than full statements.

### Where should we start if our systems do not connect?

Start with the largest accounts and a manual weekly summary from support and finance. It proves the value quickly and shows which data is worth integrating first.
