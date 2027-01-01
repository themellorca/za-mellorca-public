---
hub: discovery
record_id: DISC-433
slug: sensitive-files-that-inherit-broad-folder-permissions
title: Sensitive files that inherit overly broad folder permissions
description: Payroll exports and disciplinary letters land in folders the whole company can open. How permission inheritance causes it and how to put sensitive content behind its own boundary.
lead: Payroll exports and disciplinary letters land in folders the whole company can open. How permission inheritance causes it and how to put sensitive content behind its own boundary.
category: Knowledge & Document Operations
published_date: 2026-12-30
updated_date: 2026-12-30
eyebrow: Knowledge & Document Operations
problem_domain: Knowledge & Document Operations
problem_owner: IT manager together with the business owner of the sensitive content
budget_owner: CIO or COO
sources:
  - What is permissions inheritance? - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/what-is-permissions-inheritance
  - Data access governance reports for SharePoint sites - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/data-access-governance-reports
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013popi.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013popi.pdf
related:
  - Operational knowledge kept in personal folders | /discovery/operational-knowledge-kept-in-personal-folders/
  - Project documents that are kept long after anyone needs them | /discovery/project-documents-kept-long-after-anyone-needs-them/
  - Staff cannot tell which version of a procedure is current | /discovery/employees-cannot-tell-which-version-of-a-procedure-is-current/
summary: Payroll exports and disciplinary letters land in folders the whole company can open. How permission inheritance causes it and how to put sensitive content behind its own boundary.
layout: plain
---
A logistics company in Johannesburg keeps its documents on a company SharePoint site that every employee can open. The finance team has a folder there for month-end work. One afternoon a payroll administrator saves a salary export into a subfolder called "Payroll working" so the financial manager can check it. The subfolder was created inside the finance folder, which inherits its permissions from the site. Every employee in the company can now open the salary of every other employee. Nobody notices until a driver mentions it in the canteen.

The administrator did nothing unusual. They saved a file where their team saves files. The exposure came from a structure decision made years earlier, when the site was set up so that everyone could see everything.

## The problem in plain language

Most file storage passes permissions down from parent to child. A site, drive or top-level folder sets who can see it, and everything created inside inherits that access unless someone changes it. That is efficient for ordinary documents. It becomes a problem when sensitive content, such as payroll, disciplinary records, medical notes, bank details or customer identity documents, is saved into a location whose access was designed for general material. The file is not shared by anyone. It is simply visible to everyone who could already see the folder.

## What IT and operations leads are actually trying to solve

People describe this as "too many people can see HR files" or "we don't know who has access to what". What they want is confidence that sensitive files are only visible to the people who need them, without having to manage permissions on thousands of individual files.

## How permission inheritance works

Microsoft's explanation of [permissions inheritance in SharePoint](https://learn.microsoft.com/en-us/sharepoint/what-is-permissions-inheritance) describes the mechanism clearly. Permission settings pass from a site to its libraries, from libraries to folders, and from folders to items. Assigning someone to the members group of a site cascades their access through everything that inherits. The same article advises against breaking inheritance widely. Instead, it recommends organising a site so that sensitive material sits together in one place, so that inheritance only has to be broken once for that site or library, which is much less work than maintaining separate permission structures across many folders. It also warns that when a folder is shared through a link, people later added to the parent site automatically gain access to that shared folder.

Finding the exposure is the next problem. Microsoft's [data access governance reports](https://learn.microsoft.com/en-us/sharepoint/data-access-governance-reports) are built for this. They include a site permissions report that identifies sites with the broadest access, such as sites open to thousands of users or to the built-in "Everyone except external users" group, and activity reports that track recent sharing links and content shared with the whole organisation. These reports need additional licensing, but the questions they answer apply to any platform: which locations are open to everyone, and what sensitive content sits inside them.

## Why this becomes urgent

Audit findings are a common trigger. An internal or external auditor samples access to sensitive folders and finds that far more people can see them than the business intended. Another trigger is the rollout of AI assistants that search everything a user has permission to see. Content that was technically exposed but practically hidden in a deep folder can now be found by asking a question. Other triggers include a staff member finding something they should not have seen, a disciplinary or legal matter where confidentiality is challenged, and a customer complaint about how their documents were handled.

South African law gives this weight. Section 19 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013popi.pdf) requires a responsible party to take appropriate, reasonable technical and organisational measures to prevent unlawful access to personal information, to identify foreseeable risks, to maintain safeguards and to regularly verify that they work. Section 22 requires notification of the Information Regulator and affected people where there are reasonable grounds to believe personal information has been accessed by an unauthorised person.

## The economic consequence

The costs show up as incidents rather than line items. An employee who sees colleagues' salaries or disciplinary records creates an employee-relations problem that management time must resolve. A confirmed unauthorised access to personal information may require notification and investigation. A failed audit point generates remediation work under time pressure. And each incident erodes trust in shared storage, which pushes staff back to personal drives and email attachments, recreating the sprawl the business was trying to escape.

## The root cause

The root cause is a storage structure designed around teams and convenience rather than around sensitivity. When the whole company shares one site and teams create folders inside it, sensitive material ends up beside ordinary material and inherits ordinary access. Fixes are then made file by file, breaking inheritance in hundreds of places until nobody can explain who has access to what, a pattern related to [staff keeping old access after they change roles](/discovery/staff-keep-old-application-access-after-they-change-roles/). And nobody owns the question, because IT manages the platform while the business owns the content.

## A practical intervention

Name the sensitive content types. List the categories that need restricted access: payroll and remuneration, HR case files, medical information, bank and payment details, customer identity documents, board papers and legal matters. Assign a business owner to each.

Find where they live today. Use the reports your platform offers, or a simple search for typical file names and keywords, to find sensitive content in broadly shared locations. Start with sites, drives and folders open to everyone.

Create deliberate boundaries. Give each sensitive category its own site, library or drive with access granted to a named group, rather than restricted subfolders inside general areas. This follows the vendor guidance to group sensitive material so inheritance is set once.

Move, then lock. Move the sensitive content into the new locations, check access with the business owner, and remove the old copies. Where possible, apply sensitivity labels so that sensitive files carry their protection with them.

Review on a schedule. Run an access review of each sensitive location every quarter, with the business owner confirming who should still have access, and monitor new broad sharing between reviews.

## Diagnostic questions

- Which of your sites, drives or top-level folders can every employee open?
- Could a payroll export or HR letter end up in one of those locations today without anyone changing a setting?
- How many folders have their own unique permissions, and could anyone explain why?
- Who owns the decision about access to HR, payroll and customer identity documents?
- When did someone last check who can open your most sensitive folders?

## What good looks like

Sensitive content types are named and owned. Each lives in its own location with access granted to a defined group. General areas hold only general material. Permissions are set at the location, not file by file. Access to sensitive locations is reviewed on a schedule, and broad sharing is noticed quickly. AI assistants and search tools can be switched on without fear of surfacing content that should never have been visible.

## Where Mellorca fits

Mellorca helps businesses review their shared storage, find sensitive content in broadly shared locations and design a structure with deliberate access boundaries, through a [digital systems audit](/services/digital-systems-audit/). Related reading sits under our [security, access and compliance](/topics/security-access-and-compliance/) topic, including [access reviews that run on spreadsheets and email attestations](/discovery/access-reviews-run-on-spreadsheets-and-email-attestations/).

## Practical next actions

1. List your sensitive content types and name a business owner for each.
2. Identify every site, drive or top-level folder that every employee can open.
3. Search those locations for payroll, HR, medical, banking and identity documents.
4. Create a separate location with group-based access for each sensitive content type.
5. Move the sensitive content, confirm access with the owner and remove the old copies.
6. Schedule a quarterly access review for each sensitive location.

## Common questions

### Why not just restrict the individual sensitive files?

Because it does not scale and is easy to get wrong. Every new file must be remembered, and hundreds of unique permissions become impossible to audit, which is why the vendor guidance recommends grouping sensitive material instead.

### Does this matter before we roll out an AI assistant?

Yes. Assistants typically respect existing permissions, so anything a user can already open may be surfaced in an answer. Fixing oversharing first prevents that.

### Is every exposure a reportable breach?

Not automatically. It depends on whether there are reasonable grounds to believe personal information was accessed by an unauthorised person, which needs a case-by-case assessment with qualified advice.

*Method note: the logistics scenario is illustrative and not drawn from a specific client. The inheritance mechanism and reports come from one vendor's documentation and other platforms behave similarly in principle. The legal points summarise sections 19 and 22 of the Protection of Personal Information Act; this article is not legal advice.*
