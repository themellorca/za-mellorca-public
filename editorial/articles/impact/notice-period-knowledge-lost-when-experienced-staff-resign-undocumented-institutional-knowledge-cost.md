---
hub: impact
record_id: CPS-392
slug: notice-period-knowledge-lost-when-experienced-staff-resign-undocumented-institutional-knowledge-cost
title: The Notice Period Problem: The Cost of Knowledge That Leaves With Resignations
description: A resignation gives the business a few weeks to capture years of experience, and most of that time is spent finishing live work. What is not captured shows up later as slow replacements, lost tenders and rework.
lead: A resignation gives the business a few weeks to capture years of experience, and most of that time is spent finishing live work. What is not captured shows up later as slow replacements, lost tenders and rework.
category: Business Continuity
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: Business Continuity
commercial_domain: Business Continuity
primary_pain: Experienced employees resign with customer context, pricing rules, exceptions and personal tools that were never documented, and the short notice period is spent finishing live work
primary_cost_mechanism: Slower productivity for replacements, quoting and service errors, hours spent reconstructing lost information, consultancy fees to former staff and customer relationship damage
sources:
  - Basic Conditions of Employment Act, 1997 (Act No. 75 of 1997) - 37. Notice of termination of employment - Acts Online | https://www.acts.co.za/basic/bcoe97_37__notice_of_termination_of_employment
  - OneDrive retention and deletion - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion
related:
  - How long until we are back? The cost of not knowing your recovery time | /impact/not-knowing-recovery-time-after-major-outage-unplanned-downtime-cost/
  - Backups That Forget Too Soon: The Cost of Short Retention Periods | /impact/backup-retention-too-short-slowly-discovered-problems-recovery-cost/
  - Backups in the same place as the data: The risk of losing both | /impact/backups-same-environment-losing-both-copies-risk/
summary: A resignation gives the business a few weeks to capture years of experience, and most of that time is spent finishing live work. What is not captured shows up later as slow replacements, lost tenders and rework.
layout: plain
---
## Four weeks to transfer eleven years

A Pretoria engineering supplier receives the resignation of its senior estimator, who has priced the company's tenders for eleven years. She gives four weeks' notice. Her manager asks her to "write up how you do things", and she produces a six-page document in her last week, between finishing three live quotes and attending her farewell. Two months later her replacement loses a large tender by a margin the old estimator would have recognised immediately: the client always asks for a site establishment allowance that is not in the specification. Nobody else knew. The information was not secret. It simply lived in one person's experience, a few personal spreadsheets and an inbox that IT archived after she left.

## The knowledge that walks out

Every business holds knowledge that is not written anywhere official. It is the reason a long-serving employee can answer in a minute what a newcomer takes a day to work out. The parts that leave with resignations tend to fall into a few groups:

- **Customer and supplier context:** which client pays late but always pays, which supplier needs a call before an order, which contact actually makes decisions.
- **Exceptions and workarounds:** the steps that are not in any procedure because they only happen at month-end, during audits or when a system fails.
- **Pricing and judgement rules:** the margins, allowances and risk adjustments that experienced staff apply without thinking.
- **History:** why a decision was made, what was tried before, and which arrangements are still in force.
- **Personal tools:** spreadsheets, templates, saved searches and folders that only one person maintains.

Some of this is covered by related problems on this site, such as [one employee knowing how everything works](/impact/key-person-operational-dependency/) and [answering the same question again](/impact/same-internal-questions-undocumented-knowledge-cost/). This article focuses on the moment of resignation itself, and on the fact that most businesses treat the notice period as a countdown rather than as the last opportunity to capture what the business will otherwise lose.

## The notice period is short by design

South African law gives the business a fixed and fairly short window. Under section 37 of the Basic Conditions of Employment Act, [minimum notice periods](https://www.acts.co.za/basic/bcoe97_37__notice_of_termination_of_employment) are one week for employees with six months' service or less, two weeks for up to a year, and four weeks for a year or more, unless a contract or agreement provides otherwise. Many employment contracts for senior staff require a calendar month. Either way, the time available to transfer years of knowledge is measured in weeks, and part of it is often lost to leave being taken, a garden-leave decision or the employee's focus understandably shifting to the next job.

The technology clock is also running. Microsoft's documentation on [OneDrive retention and deletion](https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion) explains that when a user account is deleted, the manager is by default given access to that user's OneDrive, which is then deleted after a default retention period of 30 days unless retention policies or holds apply. A business that deletes accounts promptly for security reasons, as it should, can also delete the personal files that held part of the leaver's working knowledge, unless someone has reviewed and moved them first.

## How lost knowledge becomes cost

The figures below are illustrative assumptions for a business of about 60 employees losing two experienced staff a year. They show how the cost builds; they are not measurements.

### Slower productivity for the replacement

If a replacement on an assumed R35,000 a month works at 60% of the predecessor's effectiveness for the first four months instead of 80%, the extra lost output is worth about R28,000 per hire, before overtime by colleagues who fill the gap.

### Errors and lost work

Missed pricing rules, forgotten customer requirements and unknown exceptions produce lost tenders, credit notes and rework. One lost contract or one significant quoting error can outweigh every other line here.

### Time spent reconstructing

Colleagues search old emails, call the former employee informally, or rebuild spreadsheets from scratch. At an assumed 80 hours of reconstruction per departure at R300 an hour, that is R24,000 per exit.

### Consultancy and contractor fees

Some businesses rehire the former employee as a consultant at a premium to answer questions that a structured handover would have answered once.

### Customer relationship risk

Customers notice when a new contact does not know their history. The specific risk of relationships held in one salesperson's inbox is covered in [customer relationships that live in one inbox](/impact/customer-relationships-in-salesperson-inbox-lost-opportunities-when-they-leave/).

## Why it keeps happening

Knowledge capture has no owner and no deadline until someone resigns, and then the deadline is too close. Writing procedures feels like overhead during busy periods, so it is postponed indefinitely. Experienced staff are often the busiest people in the business, which makes them the least available to document their work. And the cost of a departure shows up months later as slower work and occasional mistakes, by which time nobody links it to the resignation.

## The commercial trigger point

The urgency usually arrives with the resignation of someone senior, a run of departures in one team, a planned retirement, or a sale or succession process in which a buyer asks how the business would function without particular people. Another trigger is an expensive mistake that is traced back to knowledge that left with a previous employee.

## What better looks like

A business that keeps its knowledge does three things. First, it captures knowledge continuously, as part of normal work: procedures are kept next to the systems where the work happens, customer notes are kept in the shared customer record, and personal spreadsheets that drive decisions are moved into shared, owned locations. Second, it uses the notice period deliberately: a structured handover plan begins on the day the resignation is accepted, lists the person's recurring tasks, customers, files and decisions, and schedules short recorded walkthroughs with the successor. Third, it reviews the leaver's files and mailbox before accounts are deleted, moving anything with lasting value into shared storage. Setting up shared, searchable knowledge and file structures is part of [digital operations improvement](/services/digital-operations-improvement/), and the wider issue sits within [resilience and key-person risk](/topics/resilience-and-key-person-risk/).

## Practical next actions

1. **Identify your knowledge holders.** List the people whose resignation would hurt most and what only they know.
2. **Write a handover template now.** Include recurring tasks, customers and suppliers, files and tools, exceptions and open decisions.
3. **Start the handover on the day notice is given.** Schedule walkthroughs with the successor or a colleague across the notice period, not in the last week.
4. **Record short walkthroughs.** A ten-minute screen recording of a monthly task is often more useful than a long written document.
5. **Review personal files before account deletion.** Move valuable spreadsheets, templates and folders to shared locations within the retention window.
6. **Move key knowledge out of people continuously.** Ask experienced staff to document one exception or rule each month as part of normal work.

## Common questions

### Can we ask a resigning employee to document their work?

Yes, handover work is a normal part of the notice period and can be assigned like any other task. It works better when it is planned from the first day of notice and given protected time.

### What if the employee is not cooperative during notice?

That is the strongest argument for capturing knowledge continuously. A business that only documents at resignation depends on goodwill at the moment goodwill is least certain.

### Should we keep a leaver's mailbox and files?

Keep what has business value and move it into shared storage, then apply your normal retention rules to the rest. Leaving the account active indefinitely creates security and privacy risk without solving the knowledge problem.
