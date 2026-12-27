---
hub: discovery
record_id: DISC-431
slug: customer-documents-stored-apart-from-the-customer-record
title: Customer documents stored in one place, customer records in another
description: Signed quotes, ID copies and site reports sit in drives and inboxes while the CRM holds the account. Why the split costs time and compliance, and how to link documents to the record.
lead: Signed quotes, ID copies and site reports sit in drives and inboxes while the CRM holds the account. Why the split costs time and compliance, and how to link documents to the record.
category: Knowledge & Document Operations
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Knowledge & Document Operations
problem_domain: Knowledge & Document Operations
problem_owner: Operations manager or customer operations lead
budget_owner: COO or CIO
sources:
  - Use SharePoint and Dynamics 365 apps to manage your documents - Power Platform | https://learn.microsoft.com/en-us/power-platform/admin/manage-documents-using-sharepoint
  - Set up customer engagement apps to use SharePoint Online - Power Platform | https://learn.microsoft.com/en-us/power-platform/admin/set-up-dynamics-365-online-to-use-sharepoint-online
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013popi.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013popi.pdf
related:
  - Staff cannot tell which version of a procedure is current | /discovery/employees-cannot-tell-which-version-of-a-procedure-is-current/
  - Why teams recreate documents that already exist somewhere in the business | /discovery/why-teams-recreate-documents-that-already-exist-somewhere-in-the-business/
  - Project documents that are kept long after anyone needs them | /discovery/project-documents-kept-long-after-anyone-needs-them/
summary: Signed quotes, ID copies and site reports sit in drives and inboxes while the CRM holds the account. Why the split costs time and compliance, and how to link documents to the record.
layout: plain
---
A financial services brokerage in Pretoria keeps its clients in a CRM. Each client record holds the name, contact details, policies and the adviser responsible. The documents that make the relationship real are somewhere else. Signed mandates sit in a shared drive folder named after the adviser. Copies of identity documents and proof of address arrived by email and live in the adviser's inbox. Needs analyses are saved on laptops. When a client phones and the adviser is on leave, a colleague can see the record in seconds but needs twenty minutes and three people to find the paperwork behind it.

None of this is negligent. Each document was saved where it was easiest to save at the time. The trouble is that the business now holds two versions of every customer: a tidy record in one system and a scattered paper trail in several others, with nothing joining them.

## The problem in plain language

Customer records and customer documents have drifted apart. The record says who the customer is and what they bought. The documents prove it: contracts, quotes, signed forms, identity copies, delivery notes, site reports, correspondence. When those documents are stored by person, by department or by date instead of against the customer, nobody can open a customer and see everything the business holds about them.

The symptoms are familiar. Staff ask colleagues to "send me the signed copy". The same document is saved three times in three places. Nobody is sure which version of a contract is the final one. A customer asks what information you hold about them and the answer takes days to assemble.

## What operations and sales leads are actually trying to solve

People describe this as "our files are everywhere" or "I can see the client in the CRM but not their documents". What they want is simple to state: open a customer and see every document that matters, in one place, with the right people able to see it and nobody needing to know which drive or inbox it was saved to.

## How record-linked document storage works

Most business systems now support some form of document storage attached to a record. Microsoft's guide to [using SharePoint with Dynamics 365 apps to manage documents](https://learn.microsoft.com/en-us/power-platform/admin/manage-documents-using-sharepoint) describes how documents created or uploaded from sales and service apps are stored in SharePoint while staying reachable from the record. The companion guide on [setting up customer engagement apps to use SharePoint Online](https://learn.microsoft.com/en-us/power-platform/admin/set-up-dynamics-365-online-to-use-sharepoint-online) shows the mechanism: an administrator chooses which record types should have document management, SharePoint then holds a library for each of those types (account, case, opportunity, quote and so on), and users open a record and upload or view its documents from a Documents tab. The document lives in proper document storage with versions and check-in, but the route to it starts from the customer.

Other CRM and ERP products have their own equivalents, from attachment panels to links into cloud drives. The specific tool matters less than the principle: the customer record is the front door, and documents are reached through it rather than through someone's memory of a folder path.

## Why this becomes urgent

The usual trigger is growth in volume. A business with a few hundred customers and two account managers can live with documents in personal folders, because the people who saved them are always around. With thousands of customers, more staff, more branches and more document types, the informal system breaks. Other triggers include an adviser or account manager leaving, a customer dispute that needs the signed original, a regulator or auditor asking for evidence, and a customer making a formal request to see their information.

That last trigger has legal weight in South Africa. Section 23 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013popi.pdf) gives a data subject the right to ask a responsible party to confirm whether it holds personal information about them and to request a description of that information, within a reasonable time and in a form that is generally understandable. If a customer's documents are spread across inboxes and laptops, answering that request properly means a manual search with no guarantee that it is complete.

## The economic consequence

The most visible cost is time. Every search for a document that should have been one click away takes minutes, and those minutes are spent by sales, service and finance staff many times a day. There is also rework: when staff cannot find a document they ask the customer for it again, which is irritating for the customer and signals disorganisation. Disputes take longer to settle when the signed version cannot be found quickly. And there is risk: identity copies and financial documents stored in personal inboxes are hard to protect and harder to delete when they are no longer needed.

A quieter cost is continuity. When an account manager leaves, the customer record stays but the documents leave with the mailbox or the laptop, unless someone remembers to move them. The business discovers the gap months later, when it needs a document it no longer has.

## The root cause

The root cause is that documents are filed by who saved them, not by what they are about. Email makes it easy to keep attachments in an inbox. Shared drives are usually organised by department or by person, a pattern explored in [operational knowledge kept in personal folders](/discovery/operational-knowledge-kept-in-personal-folders/). The CRM may support attachments, but nobody configured it, or uploading takes more steps than saving to the desktop. A second cause is unclear ownership: nobody has decided which system is the official home for customer documents, which is the same question covered in [how to decide what should be the system of record](/insights/how-to-decide-what-should-be-the-system-of-record/).

## A practical intervention

List the document types. Write down the ten to twenty document types the business routinely holds per customer, such as signed agreements, quotes, identity and registration documents, delivery and installation records, correspondence and complaints. Mark which ones staff need when dealing with the customer and which ones are archival.

Choose one home. Decide where customer documents will live, ideally storage that the CRM or ERP can link to directly. Configure the record types that need documents, and give each document type a simple required property such as document type and date.

Make the record the easiest route. Set up upload from the record, email-to-record or a save option in the mail client so that attaching a document to the customer takes fewer steps than saving it to a desktop. If the new route is slower, people will not use it.

Move the active backlog, not everything. Start with current customers and open matters. Move their key documents into the new home and leave older material in a read-only archive with a clear end date, rather than attempting a full historical migration on day one.

Set permissions by role. Customer documents often include personal and financial information, so access should follow the customer relationship and job role rather than "everyone with access to the shared drive".

## Diagnostic questions

- If you open a customer in your CRM or ERP, how many of their documents can you reach from that screen?
- Where do signed agreements go when they come back by email?
- When an account manager left last, what happened to the documents in their mailbox and laptop?
- How long would it take to tell a customer every document you hold that contains their personal information?
- How often do staff ask a customer for a document the business already received?

## What good looks like

Every active customer has one place for documents, reached from the customer record. Each document carries a type and a date. Staff upload from the record or from email in one or two steps. Access follows role and relationship. When someone leaves, their customers' documents stay with the customers. A request to see personal information can be answered from the record rather than from a search across mailboxes.

## Where Mellorca fits

Mellorca helps businesses connect their CRM or ERP to document storage, define document types and permissions, and plan a sensible migration of active customer files through [systems implementation and integration](/services/systems-implementation-integration/). Related reading sits under our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic.

## Practical next actions

1. List the document types you hold per customer and mark which ones staff need day to day.
2. Decide on one official home for customer documents that your CRM or ERP can link to.
3. Enable document storage on the customer, case and order records that need it, with a document type field.
4. Give staff a one-step way to attach email documents to the customer record.
5. Move the documents for current customers and open matters first, and set an end date for the old folders.
6. Test your process by answering a mock customer request for their personal information from the record alone.

## Common questions

### Should we store documents inside the CRM database itself?

Usually not for large volumes. Most businesses keep files in document storage and link them to the record, which keeps versioning and storage costs sensible while the record stays the starting point.

### Do we have to move every old customer file?

No. Start with active customers and open matters, and keep older material in a read-only archive. Move historical files only when they are needed or when a retention decision is made about them.

### Who should own this change?

An operations or customer operations lead, working with IT. The owner decides document types and rules, while IT configures the storage, links and permissions.

*Method note: the brokerage scenario is illustrative and not drawn from a specific client. The storage mechanism is taken from one vendor's documentation and other CRM and ERP products offer similar features. The legal point refers to section 23 of the Protection of Personal Information Act; this article is not legal advice.*
