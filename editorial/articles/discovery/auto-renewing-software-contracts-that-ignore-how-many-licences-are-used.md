---
hub: discovery
record_id: DISC-066
slug: auto-renewing-software-contracts-that-ignore-how-many-licences-are-used
title: Auto-renewing software contracts that ignore how many licences are actually used
description: Software subscriptions renew at last year's seat count while leavers' licences sit idle. How to link each renewal to usage evidence and act before the reduction window closes.
lead: Software subscriptions renew at last year's seat count while leavers' licences sit idle. How to link each renewal to usage evidence and act before the reduction window closes.
category: Contracts & Obligation Management
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Contracts & Obligation Management
problem_domain: Contracts & Obligation Management
problem_owner: IT or operations manager administering software contracts, with the commercial or legal manager responsible for vendor agreements
budget_owner: Financial director or managing director
sources:
  - Manage recurring billing in the Microsoft 365 admin center | https://learn.microsoft.com/en-us/microsoft-365/commerce/subscriptions/renew-your-subscription
  - Buy or remove licenses for a Microsoft business subscription | https://learn.microsoft.com/en-us/microsoft-365/commerce/licenses/buy-licenses
  - Microsoft 365 Apps Active Users Report - Microsoft 365 admin | https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/active-users-ww
related:
  - Termination notice windows missed because dates live in spreadsheets | /discovery/termination-notice-windows-missed-because-dates-live-in-spreadsheets/
  - Nobody owns the obligations that start after a contract is signed | /discovery/nobody-owns-the-obligations-that-start-after-a-contract-is-signed/
  - Why sales teams start customer renewal conversations too late | /discovery/why-sales-teams-start-customer-renewal-conversations-too-late/
summary: Software subscriptions renew at last year's seat count while leavers' licences sit idle. How to link each renewal to usage evidence and act before the reduction window closes.
layout: plain
---
Every year in the same week, a card statement at a Cape Town professional services firm shows a large annual charge for its office software and a second for its design and file-sharing tools. Both renewed automatically. The firm has 62 staff and pays for 80 seats on one platform and 25 on the other. Twelve of the paid users left during the year, and nine of the design seats have not been opened in months. By the time anyone notices, the renewal has already gone through and the next opportunity to reduce the count is a year away.

Auto-renewal is convenient, and for most core software it is the right default. The problem is that the renewal decision is taken by the billing setting, not by a person looking at how the licences are used.

## Two records that never meet

The contract or subscription lives in one place: a vendor portal, a reseller agreement, a card statement or a finance system. Usage lives somewhere else: the admin console of the software itself, the identity directory, or nowhere at all. The person who pays the bill rarely has access to the admin console, and the person with access to the admin console is rarely asked about renewals.

When those two records are not linked, the renewal quantity is simply last year's quantity, plus any seats added during the year. Seats are easy to add when someone joins. They are rarely removed when someone leaves, because removing them feels like an IT task while paying for them feels like a finance task.

## How the renewal mechanics work against you

Vendor terms often make timing more important than people realise. Microsoft's guidance on [managing recurring billing](https://learn.microsoft.com/en-us/microsoft-365/commerce/subscriptions/renew-your-subscription) explains that when a business subscription is paid by card or billing profile, recurring billing is on by default and the subscription continues to be billed at the end of each term. Turning recurring billing off does not cancel the subscription; it stays active until it expires.

The same vendor's page on [buying or removing licences](https://learn.microsoft.com/en-us/microsoft-365/commerce/licenses/buy-licenses) is more striking. For one common billing account type you can add licences at any time, but you can only remove them within seven days of buying or renewing. Outside that window, the subscription page shows the date when a reduction takes effect. It also states that you cannot reduce the licence count while all licences are assigned, so users must be unassigned first. In practice, this means a business that wants to pay for fewer seats has to clean up assignments before the renewal date and act inside a short window. A review held a month after renewal is too late.

Other vendors have their own rules, but the pattern is common: increases are easy, decreases are constrained, and the constraint is tied to the renewal date.

## The usage data is usually already there

The good news is that most major platforms already report usage. Microsoft's [active users report](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/active-users-ww) shows trends over 7, 30, 90 or 180 days, a per-user last active date for each service, whether a licence is assigned, and the date it was assigned, and it can be exported to a spreadsheet. The report's own description says it helps administrators identify underused products. The missing piece is not the data. It is a routine that brings the data to the person approving the renewal, before the renewal happens.

For software where usage is harder to see, the article on [usage data that is missing when renewals arrive](/discovery/why-software-usage-data-is-missing-when-renewals-arrive/) looks at that gap in more detail.

## Who owns it and why it surfaces now

The practical owner is whoever administers software contracts, often an IT or operations manager in a small business and a legal or commercial manager in a larger one. The budget owner is usually the financial director or managing director. The issue tends to surface when the number of contracts grows past what one person can remember: a few more tools, a few more teams buying their own, and suddenly renewals arrive every month with no one checking them.

## What it costs

The direct cost is the price of unused seats for a full term. Because many software prices are quoted in US dollars or linked to them, the rand cost of the same unused seats can also rise year on year without any change in the business. The indirect cost is negotiating weakness: a buyer who does not know actual usage cannot credibly ask for a smaller tier or a better price. The broader cost of unused licences is set out in [paying for software licences nobody uses](/impact/unused-software-licences-financial-waste/).

## Root cause

The renewal date, the licence count and the usage evidence are held by different people in different systems, and no step brings them together before the contract renews. Leavers' accounts are disabled but their licences stay assigned, as covered in [subscriptions that outlive the employee](/impact/orphaned-software-subscriptions-after-employee-leaves-cost/). And no one has been named as the business owner of each subscription, which is the subject of [why software renewals need a confirmed business owner](/discovery/why-software-renewals-need-a-confirmed-business-owner/).

## What good looks like

Each auto-renewing contract appears in a simple register with its renewal date, the date by which any reduction must be made, the current seat count, the named business owner and the person who can pull usage data. Sixty days before renewal, the owner receives a usage summary showing seats assigned, seats active in the last 90 days and seats assigned to people who have left. Thirty days before renewal, unused seats are unassigned. Inside the reduction window, the count is changed. The decision and the evidence are recorded so next year starts from a known position.

Auto-renewal stays on for core tools. It is no longer the only decision-maker.

## Questions to ask yourself

- Do you know the renewal date and reduction window for each of your five largest software subscriptions?
- Who would notice if you were paying for twenty more seats than you have active users?
- Are licences removed as part of your leaver process, or only accounts disabled?
- Has anyone compared seats paid for against seats used in the last 90 days?
- Does the person approving renewals see usage data before approving?

## Where Mellorca fits

Mellorca reviews software portfolios against usage, builds a renewal register that links each contract to its usage evidence and business owner, and sets up the reminders and leaver steps that keep seat counts honest between renewals. The work is practical: fewer surprises on the card statement and a stronger position when talking to vendors.

## Practical next actions

1. List every software subscription that renews automatically, with its renewal date, seat count, term and payment method.
2. For each one, find out from the vendor terms whether and when seats can be reduced, and record that date alongside the renewal date.
3. Export the usage or active-user report from each platform's admin console and compare active users in the last 90 days with seats paid for.
4. Add licence removal, not just account disabling, to your leaver checklist.
5. Set a reminder 60 days before each renewal that sends the usage summary to the named business owner.
6. Make the seat change inside the vendor's reduction window, and record what was changed and why.
