---
hub: discovery
record_id: DISC-214
slug: territory-changes-leave-open-deals-with-owners-who-no-longer-cover-them
title: Territory changes leave open deals with owners who no longer cover them
description: Accounts move when territories are redrawn, but open opportunities, quotes and renewals often stay behind. A territory change rule, a checklist and a weekly orphan report close the gap.
lead: Accounts move when territories are redrawn, but open opportunities, quotes and renewals often stay behind. A territory change rule, a checklist and a weekly orphan report close the gap.
category: Sales Operations & CRM
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Sales Operations & CRM
problem_domain: Sales Operations & CRM
problem_owner: Sales operations or revenue operations lead, with the CRM administrator
budget_owner: Chief revenue officer, sales director or COO
sources:
  - Deactivate and remove HubSpot users | https://knowledge.hubspot.com/user-management/remove-hubspot-users
  - Set up Sales territories | https://learn.microsoft.com/en-us/dynamics365/sales/set-up-sales-territories
  - View assigned records and details | https://learn.microsoft.com/en-us/dynamics365/sales/wa-manage-unassigned-records
related:
  - Opportunities remain open long after buyers go quiet | /discovery/why-dead-deals-stay-open-in-the-crm-and-distort-the-sales-forecast/
  - Win-loss reasons in the CRM are too vague to change strategy | /discovery/win-loss-reasons-in-the-crm-are-too-vague-to-change-strategy/
  - Quotes move to spreadsheets when CRM pricing cannot be trusted | /discovery/quotes-move-to-spreadsheets-when-crm-pricing-cannot-be-trusted/
summary: Accounts move when territories are redrawn, but open opportunities, quotes and renewals often stay behind. A territory change rule, a checklist and a weekly orphan report close the gap.
layout: plain
---
In March a Cape Town software distributor splits its Gauteng territory in two and moves a senior rep to a new key accounts team. The accounts are reassigned in the CRM within a week. The open opportunities are not. Three months later the new Gauteng North rep discovers a renewal quote that expired untouched, still owned by a colleague who no longer covers the customer, and a tender response that nobody followed up because the old owner assumed the new team had it.

Territory changes are routine in a growing sales team. People are promoted, regions are split or merged, new channels are added and staff leave. Each change moves accounts. Too often it leaves the deals behind.

## The problem in plain language

An orphaned opportunity is a live deal whose owner no longer covers the customer or no longer works in sales. It still shows in pipeline reports, so it looks managed. In reality nobody is calling the buyer, nobody is updating the close date and nobody will notice when it quietly dies.

The cause is usually simple. Account ownership and opportunity ownership are separate fields, and the territory change was applied to one but not the other. Or the reassignment was done by a filtered list that missed deals in unusual stages, deals linked to a parent company or deals owned by someone who had already left. The CRM did exactly what it was told; nobody told it about the deals.

## What sales leaders are actually trying to solve

Sales operations leads describe this as pipeline hygiene, lost renewals or confusion about who owns what. What they need is a territory change process that treats open opportunities, tasks and quotes as part of the move, with a check afterwards that nothing was left with an owner who should no longer have it.

## How CRM platforms behave when ownership changes

Vendor documentation shows why the gap opens so easily. HubSpot's guide to [removing and deactivating users](https://knowledge.hubspot.com/user-management/remove-hubspot-users) says that a deactivated user remains assigned to their records, so their deals keep the old owner for reporting and forecasting, and advises reassigning what the user owns before deactivating them. When a user is removed, contacts, companies, deals and tickets they owned show the removed user's email as the owner. In other words, the system preserves the old ownership by design. Unless someone moves the deals, they stay with a person who will never work them.

Microsoft's documentation on [setting up sales territories in Dynamics 365 Sales](https://learn.microsoft.com/en-us/dynamics365/sales/set-up-sales-territories) shows the territory side: territories have a manager and members, and members can be added or removed as territories change. Its guide to [viewing assigned and unassigned records](https://learn.microsoft.com/en-us/dynamics365/sales/wa-manage-unassigned-records) lists the reasons automatic assignment fails, including a record that meets no rule's conditions and no sellers meeting the conditions when the rules ran. Managers can view records that need attention, assign them by hand or rerun the rules. The point is that automated assignment handles the records the rules were written for; changes to the territory structure need the rules updated and a sweep of what fell through.

## Why this becomes urgent

The trigger is usually a visible loss. A renewal lapses, a customer complains that nobody returned their call, or a large deal appears in the forecast under the name of someone who left months ago. The question then becomes how many other deals are in the same position. Restructures in South African businesses often coincide with the financial year end in February, budget cycles or the opening of a new regional office, which means several territory changes land at once and the clean-up is postponed.

## What it costs

The clearest cost is lost revenue: renewals and expansions that lapse, and late-stage deals that stall when the buyer's contact disappears. There is a forecasting cost too, because orphaned deals inflate the pipeline with figures nobody is working. Commission disputes follow when a deal closes and two reps claim it. Customers notice as well. When a buyer has to explain their needs again to a new rep who did not know the deal existed, confidence in the supplier drops. The broader cost of relationships that sit with one person is described in [when customer relationships live in one salesperson's inbox](/impact/customer-relationships-in-salesperson-inbox-lost-opportunities-when-they-leave/).

## Root cause

The root cause is that territory design and record ownership are managed as separate exercises. Sales leadership redraws the map in a spreadsheet or slide, and someone then updates account owners. Opportunities, open tasks, quotes and scheduled sequences are not part of the change list, and no report checks for open deals whose owner no longer matches the account's territory. A second cause is unclear rules for deals in flight: should a late-stage deal stay with the rep who built it, move with the account, or be shared? When nobody decides, each case is handled differently or not at all. For related ownership rules, see [who owns a lead when territories and channels overlap](/discovery/who-owns-this-lead-when-territories-and-channels-overlap/).

## A practical intervention

Write a short territory change rule before the next restructure. It should say what happens to open opportunities at each stage. A common pattern is that early-stage deals move with the account, late-stage deals stay with the current rep until they close with a named new owner as a follower, and renewals always move with the account.

Treat a territory change as a project with a checklist: update territory definitions and assignment rules; reassign accounts; reassign open opportunities, tasks, quotes and sequences according to the rule; and hand over each late-stage deal in a short call between the old and new owner.

Build an orphan report and run it weekly. It should list open opportunities where the owner is inactive, where the owner is not a member of the account's territory, or where the deal has had no activity for a set number of days. Give the report to a named person in sales operations, not to the whole team.

Finally, link people changes to the CRM. When HR records that a rep is leaving or changing role, sales operations should receive a task to reassign their records before the account is deactivated.

## Diagnostic questions

- How many open opportunities today are owned by someone who is inactive or no longer covers the customer?
- Do you have a written rule for what happens to late-stage deals when a territory changes?
- When the last territory change happened, were open quotes, tasks and sequences reassigned as well as accounts?
- Who receives a report of records that automatic assignment could not place?
- Does sales operations hear about a rep leaving before or after their CRM user is deactivated?

## What good looks like

Every territory change follows the same checklist, and open deals move according to a written rule. An orphan report is reviewed weekly and usually comes back empty. Departing reps' records are reassigned before their access is removed. Customers keep a named contact through every restructure, and the pipeline only shows deals someone is actually working.

## Where Mellorca fits

Mellorca helps sales teams turn territory changes into a repeatable process: updating assignment rules, building the orphan report and connecting HR events to CRM reassignment. Where the CRM, HR system and quoting tool are disconnected, our [systems implementation and integration](/services/systems-implementation-integration/) work links them so ownership changes reach every record. More on this area is collected under [sales, CRM and customer operations](/topics/sales-and-customer-operations/).

## Practical next actions

1. Run a report today of open opportunities whose owner is inactive or does not belong to the account's current territory.
2. Reassign the deals that report finds, starting with renewals and late-stage opportunities.
3. Write a one-page territory change rule covering early-stage deals, late-stage deals and renewals.
4. Add opportunities, tasks, quotes and sequences to the territory change checklist alongside accounts.
5. Schedule the orphan report weekly and name one person in sales operations to act on it.
6. Agree with HR that sales operations is notified before any sales user is deactivated.

## Common questions

### Should late-stage deals move with the account or stay with the rep?

Many teams let late-stage deals stay with the rep who built them until they close, with the new account owner involved. What matters most is writing the rule down and applying it the same way every time.

### Why not just deactivate the departing rep's user and sort it out later?

Deactivated users usually remain the owner of their records, so their deals keep appearing in reports while nobody works them. Reassigning first avoids a period in which customers have no real contact.

### Can automatic assignment rules prevent orphaned deals on their own?

They help, but rules only place records that match their conditions. After a territory change the rules must be updated, and records that fail to match need a regular review.

*Method note: this article uses HubSpot and Microsoft Dynamics 365 documentation to illustrate how CRMs handle ownership and assignment. Behaviour differs between products and versions, so check your own system. The scenario is illustrative.*
