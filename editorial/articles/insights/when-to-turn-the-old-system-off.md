---
hub: insights
record_id: INS-367
slug: when-to-turn-the-old-system-off
title: When to Turn the Old System Off
description: Switch off a replaced system only when every business cycle has run without it, nobody needs it and required records sit in a readable archive.
lead: Switch off a replaced system only when every business cycle has run without it, nobody needs it and required records sit in a readable archive.
category: Systems Implementation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Systems Implementation
sources:
  - Retiring your service | https://www.gov.uk/service-manual/agile-delivery/retiring-your-service
  - Record keeping - South African Revenue Service | https://www.sars.gov.za/client-segments/record-keeping/
  - Section 14 Retention and restriction of records - POPIA | https://popia.co.za/section-14-retention-and-restriction-of-records/
  - Manage data for customer engagement apps - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/data-management-product-specific-ce
related:
  - How to Measure Whether a New System Is Actually Adopted | /insights/how-to-measure-whether-a-new-system-is-actually-adopted/
  - How to Prevent Requirements From Growing Without Control | /insights/how-to-prevent-requirements-from-growing-without-control/
  - What a Successful Systems Handover Looks Like | /insights/what-a-successful-systems-handover-looks-like/
summary: Switch off a replaced system only when every business cycle has run without it, nobody needs it and required records sit in a readable archive.
layout: plain
---
Turn the old system off when three things are true: the new system has handled every important business cycle at least once without help from the old one, nobody needs the old system to do their job, and the records you must keep have a safe, readable home that does not depend on the old software. Until all three hold, switching off is a gamble. Once they do, keeping the old system running is a cost and a risk in its own right.

Most businesses get this decision wrong in one of two directions. Some switch off on go-live weekend because the licence renewal is due, and discover in month three that the year-end adjustments, the debtor history or the supplier price lists lived only in the system that is now gone. Others never switch off at all. The old package sits on a server in the back office for years "just in case", still holding customer data, still with active logins, and still quietly used by the one person who never trusted the replacement.

## Why the switch-off date deserves its own plan

Implementation plans tend to end at go-live. Retirement of the old system is treated as tidying up. In practice it is a separate piece of work with its own risks: data you are legally required to keep, staff who still rely on the old screens, integrations nobody remembered, and suppliers who will stop supporting the old software regardless of your plans.

The UK government's guidance on [retiring a service](https://www.gov.uk/service-manual/agile-delivery/retiring-your-service) is written for public services, but its structure suits a business system well. It starts with what happens to each user need, then asks teams to tell each group of users what is changing and what happens to their data, to give those who connect to the service through software time to adapt, and to have a plan for securing the information held, with retention policies and support to maintain them. Replace "API users" with "the integration that sends orders to your courier" and the checklist reads like one for a mid-sized South African business.

## Five tests before you switch off

### 1. Every business cycle has run in the new system

A system that has run for three weeks has not yet been tested by month-end, quarter-end, a VAT period, payroll year-end or your busiest trading season. List the cycles that matter to your business and tick each one off only after it has completed in the new system without anyone opening the old one. For a business that went live in February, that may mean keeping the old system available, read-only, until after the financial year-end in February of the following year.

### 2. Nobody is still working in the old system

Check the old system's login history rather than asking people. If anyone has logged in during the past month, find out why. Usually it is one of three things: a report the new system does not yet produce, historic information that was not migrated, or a habit. The first two are gaps to close; the third is a conversation to have. Our guide on [migrating systems in stages](/insights/how-to-migrate-systems-in-stages/) explains how to move work deliberately so that this check confirms what you expect.

### 3. Every connection has been found and moved

Old systems collect hidden connections: a nightly export to the bank, a file the warehouse scanner picks up, a report emailed to a director every Monday. Before switching off, list every inbound and outbound connection and confirm each one has been replaced, retired on purpose, or moved. If you do not know what the old system is connected to, switch off its scheduled jobs for a week before switching off the system itself, and see who complains.

### 4. The records you must keep have a home

This is the test most often skipped, and the one with legal consequences. In South Africa, SARS's [record-keeping guidance](https://www.sars.gov.za/client-segments/record-keeping/) says that where a return has been submitted, records must be kept for five years from the date of submission. It also says records must be kept until an audit or investigation is concluded, and, where there is an objection or appeal, for five years or until the disputed decision becomes final. Electronic records are allowed in the form the Commissioner prescribes, and keeping them at a place outside South Africa needs prior authorisation.

Personal information pulls in the other direction. Section 14 of the Protection of Personal Information Act on [retention and restriction of records](https://popia.co.za/section-14-retention-and-restriction-of-records/) says records of personal information must not be kept longer than necessary for the purpose, unless, among other exceptions, retention is required or authorised by law. Once you are no longer authorised to keep them, they must be destroyed, deleted or de-identified as soon as reasonably practicable, in a way that prevents reconstruction.

Together these mean you cannot simply keep everything forever, and you cannot simply delete the old system. You need to decide, record by record type, what must be kept, for how long, and where.

### 5. Someone can still read the archive in four years

An archive that needs the old software to open is not an archive; it is a dependency. If the old package runs on an ageing server, or its licence will lapse, export what you must keep into a format that does not need it: PDF statements and invoices, CSV or database exports of transactions with a short description of each column, and the chart of accounts and customer lists that give the numbers meaning. Test that someone who never used the old system can find a specific invoice from three years ago.

## You do not have to migrate everything

Teams often delay switch-off because they feel every historic record must first be loaded into the new platform. Microsoft's Dynamics 365 guidance on [managing data for customer engagement apps](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/data-management-product-specific-ce) makes the opposite point: needing to see data does not mean it must live in the new database, and the value of the data should be weighed against the quality, volume, time and cost of moving it. For many small and mid-sized businesses, the practical answer is to migrate open and recent records into the new system and put closed history into a read-only archive that is searchable and retained for the required period.

Our article on [what a CRM migration should include beyond moving records](/insights/what-a-crm-migration-should-include-beyond-moving-records/) covers deciding which records travel and which stay behind.

## The cost of never switching off

A system kept "just in case" is rarely harmless. It holds personal information you may no longer be entitled to keep. It has user accounts that outlive the staff who used them. It may run on software no longer receiving security updates. It costs licence fees, hosting and someone's attention. And it keeps a second version of the truth alive, so that two people can answer the same question differently depending on which system they checked.

A useful discipline is to set a switch-off date during the implementation, review it at each milestone, and require a named person to justify any extension in writing. This fits naturally within the wider work described on our [systems strategy and growth](/topics/systems-strategy-and-growth/) topic page.

## A worked example

A Durban engineering supplier moved from a desktop accounting and stock package to a cloud platform in March. Rather than cancel the old licence immediately, it set three milestones. In June, after the first quarter's VAT return was filed from the new system, it removed all logins from the old package except two finance staff, who were given read-only access. In the following March, after year-end close, it exported five years of invoices, statements and the general ledger to PDF and CSV, stored them in its document system with a retention date for each financial year, and tested retrieval with a staff member who had joined after go-live. Only then did it cancel the licence and wipe the old server, recording the date and method.

## Practical next actions

1. List the business cycles your old system supported (month-end, VAT, payroll year-end, peak season) and record when each has completed cleanly in the new system.
2. Pull the old system's login and scheduled job history for the last 60 days and follow up every use you did not expect.
3. For each type of record in the old system, decide how long it must be kept, what can be deleted, and in what format it will be archived, checking the SARS and POPIA requirements that apply.
4. Export the archive to formats that do not need the old software and test retrieval with someone unfamiliar with the old system.
5. Set a written switch-off date with a named owner, remove remaining logins, then decommission and record how the old data was disposed of.

If you would like help planning the transition and the retirement together, our [systems implementation and integration](/services/systems-implementation-integration/) service covers both.

## Common questions

### Can we keep the old system running read-only instead of archiving?

Yes, for a limited period, and it is often sensible until the first full financial year has closed in the new system. Over the longer term it keeps old software, accounts and personal information alive, so plan an export that does not depend on the old package.

### How long do we have to keep tax records from the old system?

SARS's record-keeping guidance gives five years from the date a return is submitted as the general rule. Records must also be kept until any audit or investigation is concluded, and special rules apply while an objection or appeal is open, so check with your tax practitioner before deleting anything.

### Should we delete personal information when we switch off?

POPIA section 14 says personal information must not be kept longer than necessary unless an exception, such as a legal requirement, applies. Keep what the law requires for the required period, and destroy or de-identify the rest so that it cannot be reconstructed.
