---
hub: patterns
record_id: PAT-172
slug: why-revenue-leakage-hides-inside-billing-exceptions
title: Why Revenue Leakage Hides Inside Billing Exceptions
description: Credits, waivers, suspensions and temporary rates are granted by many people and recorded in notes. Here is why revenue leaks through these exceptions and how to give them structure and an end date.
lead: Credits, waivers, suspensions and temporary rates are granted by many people and recorded in notes. Here is why revenue leaks through these exceptions and how to give them structure and an end date.
category: Finance, Billing & Cash Flow
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Finance, Billing & Cash Flow
pattern_family: Finance, Billing & Cash Flow
observable_condition: Credits, free months, suspensions and reduced rates are promised by staff and noted in free text, and many keep running long after they should have ended.
primary_identification: Unmanaged billing exceptions: concessions are granted outside the billing system with no structured record, approval or expiry, so they cannot be controlled, reversed or totalled.
commercial_value_dimensions: Recurring revenue, margin, financial control, revenue reliability and audit readiness
sources:
  - Correct or cancel a posted sales invoice - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-correct-cancel-sales-invoice
  - IFRS - IFRS 15 Revenue from Contracts with Customers | https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/
related:
  - Signs Your Financial Process Depends Too Much on Handoffs | /patterns/signs-your-financial-process-depends-too-much-on-handoffs/
  - When Pricing Rules Live in People's Heads | /patterns/when-pricing-rules-live-in-peoples-heads/
  - Why does sending an invoice require so much work? | /patterns/why-sending-an-invoice-requires-so-much-work/
summary: Credits, waivers, suspensions and temporary rates are granted by many people and recorded in notes. Here is why revenue leaks through these exceptions and how to give them structure and an end date.
layout: plain
---
## Observable condition

An alarm monitoring and armed response company in Bellville bills several thousand residential and small business clients a monthly fee. Most months the billing run is routine. The trouble is in the exceptions.

A client whose panel kept failing was told by a technician that the next two months would be free. A shop owner moving premises asked to suspend the contract for six weeks. A complex manager negotiated a reduced rate for twelve units while a dispute about response times was settled. A call-out fee was waived because the alarm was a false trigger caused by the company's own equipment. Each concession was reasonable. Each was noted somewhere: in the client's notes field, in an email to the billing clerk, on a sticky note on her screen.

A year later, the owner notices that some suspended clients were never restarted, the free months became free quarters, and the reduced rate for the complex is still running though the dispute ended long ago.

## Realisation

The realisation is that revenue rarely leaks through the standard billing path. The standard path is tested every month. It leaks through the exceptions, because each exception is handled once, by hand, and has no built-in end.

An exception without a start date, an end date, a reason and an approver is not a decision; it is an open tap. And because exceptions are spread across notes and inboxes, nobody can add them up to see what they cost.

**Realisation prompt:** how many clients are currently being billed something other than their standard contract amount, and could anyone in the business produce that list today?

## Identification

This is a pattern of unmanaged billing exceptions. The visible symptom is clients billed incorrectly long after a concession should have ended. The common assumption is that the billing clerk made mistakes. The structural cause is that credits, waivers, suspensions and temporary rates are granted outside the billing system, with no structured record, approval or expiry, so they cannot be controlled or reversed.

It is closely related to [when manual exceptions become the normal process](/patterns/when-manual-exceptions-become-the-normal-process/). That pattern looks at exceptions across operations generally. This one follows them into the invoice and the revenue line.

## Diagnosis

- **Anyone can promise a concession.** Technicians, salespeople and managers grant credits and waivers without a limit or an approval step.
- **Exceptions are recorded as free text.** Notes and emails cannot be filtered, totalled or used to drive billing automatically.
- **Nothing expires.** Temporary rates and suspensions have no end date, so they continue until someone notices.
- **Corrections bypass the audit trail.** Invoices are edited or reissued informally instead of being corrected through proper credit notes, so the history is lost.
- **Nobody reports on exceptions.** The business measures billed revenue, not the gap between contracted and billed amounts.

## Commercial impact

The commercial value at stake is revenue, margin, control and audit readiness.

Revenue is lost directly. Concessions that run past their intended end and suspended accounts that never restart reduce income every month without anyone deciding they should.

Revenue figures become less reliable. Under [IFRS 15, the revenue standard](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/), where the consideration in a contract includes a variable amount, the business must estimate it. Credits, discounts and waivers granted informally make that amount hard to know, which matters for businesses that report under IFRS or IFRS for SMEs.

Control weakens. When concessions can be given by anyone and recorded anywhere, the business cannot distinguish a fair goodwill gesture from an error or from abuse.

Disputes take longer. Without a clear record of what was agreed, resolving a client's query about their bill becomes an investigation.

## Common misidentification

The first misreading is that the billing clerk needs to be more careful. She is being asked to remember and apply decisions made by others in places she cannot see.

The second is to ban concessions. Goodwill credits and suspensions keep clients; the problem is the absence of structure, not the concessions themselves.

The third is to look for the leak in the billing software. The standard billing usually works; the leak sits in the manual layer around it.

## Possibility

The possibility is a business where every exception is raised as a structured request with a type, amount, reason, start date and end date, approved within a defined limit and applied by the billing system automatically. Expired exceptions fall away without anyone remembering to remove them, and a monthly report shows the total value of exceptions by type and by who granted them.

Corrections then follow a proper trail. [Microsoft's documentation on correcting or cancelling posted sales invoices in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-correct-cancel-sales-invoice) describes how cancelling or correcting an invoice creates a corrective credit memo that reverses the original entries and leaves the credit memo in place for the audit trail, and recommends a credit memo once an invoice is paid or shipped. Whatever system you use, corrections should leave a record rather than overwrite one.

## Intervention

Start by finding the exceptions. Compare each client's contracted amount with what was billed over the last six months, and list every difference with its reason if one can be found.

Define a small set of exception types, such as goodwill credit, temporary rate, suspension and fee waiver, and decide who may approve each and up to what value.

Create one route for requesting exceptions, even a simple form, that captures the type, amount, dates and approver, and feeds the billing system rather than a person's inbox.

Make every exception expire by default, and review a monthly report of active exceptions and their value.

## Practical next actions

1. Compare contracted and billed amounts for every client over the last six months.
2. List all active credits, waivers, suspensions and temporary rates, with their reasons.
3. Define exception types and approval limits for each role.
4. Introduce one structured request route that records dates, reason and approver.
5. Give every exception an end date and remove those that have expired.
6. Correct invoices only through credit notes so the audit trail is kept.

## Common questions

### How do we know whether billing exceptions are costing us money?

Compare what each client's contract says they should pay with what they were actually billed. The differences, and how long they have run, show the size of the issue.

### Should technicians and salespeople still be able to offer credits?

They can, within set limits and through a recorded request. That keeps the goodwill benefit while giving the business a record it can control.

### Why not just edit the invoice when a client complains?

Editing removes the history of what was billed and why it changed. A credit note keeps the original and the correction visible for audit and for future queries.

## Diagnostic questions

- Who in the business can grant a credit or waiver, and is there a limit?
- Where are concessions recorded, and can they be listed and totalled?
- How many temporary arrangements have no end date?
- When did someone last review all active billing exceptions together?

## Bottom line

Revenue leakage hides inside billing exceptions because exceptions are granted by many people, recorded in free text and never expire. Structure them, give them approvals and end dates, and correct invoices through a proper trail, and the leak becomes visible and controllable. This sits within [finance and revenue operations](/topics/finance-and-revenue-operations/), and a [digital systems audit](/services/digital-systems-audit/) is a practical way to find where exceptions are entering outside your systems.

## Article summary

If your clients are on concessions nobody can list, or temporary arrangements that never ended, revenue is probably leaking through billing exceptions rather than standard billing. Giving each exception a structured record, an approver and an end date protects revenue without losing the flexibility that keeps clients. [Explore our solutions](/solutions/) or [start a conversation](/contact/) so we can look at how exceptions reach your invoices.
