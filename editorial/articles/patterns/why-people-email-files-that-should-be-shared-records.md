---
hub: patterns
record_id: PAT-262
slug: why-people-email-files-that-should-be-shared-records
title: Why People Email Files That Should Be Shared Records
description: Stock sheets, job lists and rosters travel as email attachments, and every reply creates a new copy. Why information that many people need ends up emailed as files.
lead: Stock sheets, job lists and rosters travel as email attachments, and every reply creates a new copy. Why information that many people need ends up emailed as files.
category: Spreadsheet Dependency & Shadow Operations
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Spreadsheet Dependency & Shadow Operations
pattern_family: Spreadsheet Dependency & Shadow Operations
observable_condition: Stock sheets, production schedules and rosters are emailed as attachments every week, and recipients end up working from different versions.
primary_identification: File-as-message: shared operational data has no agreed live home, so copies are distributed by email, which also serves as the change notification.
commercial_value_dimensions: Operational accuracy, reconciliation time, decision speed and control of personal information
sources:
  - Share files and folders in Microsoft OneDrive - Microsoft Support | https://support.microsoft.com/en-us/office/share-onedrive-files-and-folders-9fcc2f7d-de0c-4cec-93b0-a82024800c07
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - The hidden risk of one file controlling an operation | /patterns/the-hidden-risk-of-one-file-controlling-an-operation/
  - Why is your most important process running in Excel? | /patterns/why-your-most-important-process-is-running-in-excel/
  - Why teams build spreadsheets after the business buys enterprise software | /patterns/why-teams-build-spreadsheets-after-the-business-buys-enterprise-software/
summary: Stock sheets, job lists and rosters travel as email attachments, and every reply creates a new copy. Why information that many people need ends up emailed as files.
layout: plain
---
## Observable condition

Every Monday the stores clerk emails the stock-on-hand spreadsheet to sales. On Wednesday the production planner emails a revised schedule as an attachment to six people. On Friday the roster arrives as a PDF in the staff chat group. By the following Tuesday, three people are working from different versions, one has added their own column, and a manager is asking which file is right.

The information in these files is not personal or one-off. It is shared operational data: what is in stock, what is scheduled, who is working. Many people need to read it, some need to update it, and it changes constantly. Yet it moves around the business as static files attached to messages.

An illustrative example: a food manufacturer in the Western Cape with three shifts. The weekly production plan, stock availability and maintenance schedule are all Excel files emailed between departments. When the plan changes mid-week, a new file is sent, but some supervisors keep working from the earlier one printed on the factory floor.

## Realisation

The realisation is that emailing a file freezes a moving picture. The moment an attachment is sent, it begins to go out of date, and each recipient now holds an independent copy that can be edited, forwarded and saved. The business ends up with many snapshots instead of one live record.

The tools to avoid this are usually already available. [Microsoft's guidance on sharing OneDrive files and folders](https://support.microsoft.com/en-us/office/share-onedrive-files-and-folders-9fcc2f7d-de0c-4cec-93b0-a82024800c07) describes sending a link to a single file instead of a copy, with permissions such as can edit, can view or can't download, and the option to limit access to people already given access or to people in the organisation. Everyone opens the same file, so updates are seen by all. The question is why staff still reach for the attachment.

**Realisation prompt:** which files does your team email to each other every week, and how many versions of each exist right now?

## Identification

This is a file-as-message pattern. The visible symptom is recurring attachments carrying operational data. The common assumption is that people just prefer email. The structural cause is that shared operational data has no agreed live home, so the only way to distribute it is to send a copy, and email has become the default transport.

Related patterns: [when nobody knows which spreadsheet is the latest](/patterns/when-nobody-knows-which-spreadsheet-is-the-latest/), [when shared spreadsheets become informal databases](/patterns/when-shared-spreadsheets-become-informal-databases/) and [the cost of running business processes through email threads](/patterns/the-cost-of-running-business-processes-through-email-threads/). This article looks at why the attachment habit persists and what should replace it.

## Diagnosis

- **The file lives on one person's computer.** The master copy is local, so sharing means sending.
- **Email is the notification.** Sending the file is also how people are told something changed; removing the attachment feels like removing the alert.
- **Access is unclear.** Staff are unsure who can open shared folders, so attachments feel safer.
- **Some recipients are outside the system.** Shift supervisors, drivers or external partners may not have accounts, so they receive files instead.
- **The data belongs in a list, not a document.** Stock levels, schedules and rosters are records with rows and statuses, better suited to a shared list or system than a file.

## Commercial impact

The commercial value at stake is operational accuracy, staff time, information security and decision speed.

When people work from different copies, the business makes decisions on stale data. Sales promises stock that has already been allocated. Production follows a superseded schedule. Staff turn up for a shift that was changed. Each mismatch causes rework, delay or customer disappointment.

Reconciling versions also costs time. Someone has to merge edits from several returned copies, confirm which figures are right and send a corrected file, which then starts the cycle again.

Attachments also move information beyond control. A file sent to a personal address or forwarded outside the business cannot be recalled. Where the file contains personal information, such as staff rosters with contact details, [section 19 of POPIA](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires appropriate technical and organisational measures to secure it. Uncontrolled copies in inboxes make that much harder.

## Common misidentification

The usual response is a rule: "stop emailing files, use the shared drive." Without solving the underlying needs, such as notification, access for everyone who needs it and a suitable structure for the data, staff return to attachments because they work. Another response is to buy a large system for a problem that may need only a shared list and a link.

## Possibility

In a better state, each piece of shared operational data has one live home: a shared workbook, a list or a module in an existing system. People receive a link once and always see the current state. Changes trigger notifications to the people who need to know, so email carries the alert, not the data. Staff without full accounts get view access through a mobile link or a simple portal. Permissions are set deliberately, and the business knows who can see what.

## Intervention

Start with the file that is emailed most often and causes the most confusion, and give it a live home with link-based access.

## Practical next actions

1. **List recurring attachments.** Identify the files sent internally every day or week, and who sends and receives them.
2. **Choose the right home.** Decide whether each belongs in a shared workbook, a list or an existing business system.
3. **Share by link with deliberate permissions.** Set who can edit and who can view, rather than relying on who received the email.
4. **Replace the file with a notification.** When the data changes, notify people with a link instead of sending a new copy.
5. **Cover staff without accounts.** Provide view-only or mobile access for floor and field staff.
6. **Retire old copies.** Ask recipients to delete previous versions and stop forwarding attachments of that file.

## Diagnostic questions

- Which operational files are emailed internally more than once a week?
- How often do teams discover they are working from different versions?
- Who would lose access to key information if attachments stopped?
- Do any emailed files contain personal information about staff or customers?
- Is the data in these files really a list of records that a system should hold?

## Article summary

Emailing files that many people need turns live operational data into scattered snapshots that go stale and drift apart. The habit persists because the data has no live home and email doubles as the alert. Giving shared data one linked home, with notifications and deliberate access, removes the version confusion. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine which files travel by email in your business and how Mellorca may be able to help.
