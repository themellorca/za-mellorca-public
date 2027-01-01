---
hub: discovery
record_id: DISC-199
slug: keep-every-photo-document-and-message-with-the-customer-case
title: Keep every photo, document and message with the customer case
description: Photos on a phone, a PDF in email, a quote on a shared drive. How to give each customer case one evidence trail that agents can find and rely on later.
lead: Photos on a phone, a PDF in email, a quote on a shared drive. How to give each customer case one evidence trail that agents can find and rely on later.
category: Customer Service & Support Operations
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: Customer Service & Support Operations
problem_domain: Customer Service & Support Operations
problem_owner: Customer service manager or claims manager
budget_owner: Operations director
sources:
  - Electronic Communications and Transactions Act, 2002 (Act No. 25 of 2002) - 15. Admissibility and evidential weight of data messages - Acts | https://www.acts.co.za/electronic-communications-and-transactions-act-2002/15__admissibility_and_evidential_weight_of_data_messages
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
  - Use the attachment control to customize forms | https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/add-attachment-control
related:
  - Customer updates are written by hand for every open case | /discovery/customer-case-updates-written-by-hand-for-every-open-case/
  - Support agents keep troubleshooting notes outside the knowledge base | /discovery/support-agents-keep-troubleshooting-notes-outside-the-knowledge-base/
  - Customers have to repeat their problem after every handoff | /discovery/customers-repeat-the-same-problem-after-every-handoff/
summary: Photos on a phone, a PDF in email, a quote on a shared drive. How to give each customer case one evidence trail that agents can find and rely on later.
layout: plain
---
The rule that solves scattered evidence is simple: if it helped to decide the case, it is attached to the case or linked from it, on the day it arrives. Everything else in this article is about making that rule easy enough for busy people to follow.

Consider a warranty claim at an appliance distributor. The customer sent photos by WhatsApp to a technician. The proof of purchase is in the sales inbox. The technician's report is on a tablet, and the supplier's reply is in the claims manager's email. The case itself reads "awaiting docs". When the customer phones to complain, the agent asks for the photos again. They have now been sent three times.

## The case is there, but the proof is elsewhere

A case record holds the conversation the support tool knows about. Evidence arrives however it likes: messaging apps, personal inboxes, shared drives, field apps, courier portals. Each file has a home. None of the homes knows about the others.

Managers describe this as needing a document management system, wanting to stop asking customers twice, or losing disputes for lack of paperwork. What they need is one trail per case, with every item in it or pointed to, and a way for the next person to see at a glance what is there and what is missing.

## What the tools and the law say

Support tools will hold files, within limits that are worth knowing. Zendesk's page on [attachments in tickets](https://support.zendesk.com/hc/en-us/articles/4408832757146-Allowing-attachments-in-tickets) says files arriving by email or web form can be up to 50 MB each, and that where a file is larger the ticket is created without it. A customer who emails a long video may believe that you have it. The same page describes a private attachments setting that requires both agents and customers to sign in before viewing.

In Dynamics 365 Customer Service, an [attachment control on the case form](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/add-attachment-control) lets staff upload files while creating a case, and can also show attachments that came in through email, notes and conversations. One list for several channels is exactly what an agent needs, but somebody has to configure it.

How you store files can matter if a disagreement becomes formal. [Section 15 of the Electronic Communications and Transactions Act](https://www.acts.co.za/electronic-communications-and-transactions-act-2002/15__admissibility_and_evidential_weight_of_data_messages) says that information in a data message must be given due evidential weight, assessed by factors that include how reliably it was generated, stored or communicated, how its integrity was maintained and how its originator was identified. A photo saved to the case on arrival, with the sender and date, is in a better position than a copy forwarded twice from somebody's phone.

These files are often personal. [Section 19 of POPIA](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires reasonable technical and organisational measures to prevent loss of, damage to and unlawful access to personal information. An identity document lying in a technician's photo gallery is hard to square with that.

## Who should fix it

The customer service or claims manager owns the rule and the case layout. IT or the system administrator owns storage and access. The operations director funds the change, because technicians, drivers and sales staff have to change what they do as well.

Customer churn tends to be the trigger. Departing customers mention being asked for the same thing again and again. Losing a supplier claim because proof could not be found within the deadline, or a privacy complaint about a shared photo, will also bring it to the table.

## What scattered evidence costs

Search time comes first: agents and specialists hunting through inboxes for a file they know exists. Then delay, since a decision cannot be made until the papers are together. After that come claims that cannot be recovered from suppliers or insurers, goodwill payments made because it is easier than finding the proof, and cases reopened after a staff member leaves with the only copy. Customers experience it as not being believed.

## Why files drift away

- **The easiest route is outside the system.** Sending a photo to a known number takes seconds.
- **Field staff cannot reach the case.** If the technician has no access, their evidence stays on the device.
- **No one knows what is required.** Without a list per case type, each agent asks for something different.
- **Links break.** Pointing to a shared drive works until the folder is moved or renamed.

A similar pattern in internal documents is covered in [why staff rebuild documents instead of finding the original](/patterns/why-staff-rebuild-documents-instead-of-finding-the-original/).

## Setting up one evidence trail

**Write a checklist per case type.** For a warranty claim: proof of purchase, serial number, photo of the fault, technician's report, supplier decision. Show it on the case with a tick for each item received.

**Give customers one way in.** Send an upload link that carries the case number, or a reply address that files attachments automatically. If customers will use WhatsApp whatever you do, connect a business account to the support tool so that messages land on the case.

**Give field staff the same.** A mobile form that asks for the case number and uploads directly is usually enough. The photo should not need to pass through a personal phone's gallery.

**Decide what is stored and what is linked.** Attach what the customer or technician sent. For large files, or documents managed elsewhere such as contracts, link to the controlled original.

**Name files by content.** Case number, type and date: "48213 fault photo 2026-03-04". Avoid "IMG_0042".

**Control who sees what.** Restrict identity documents and medical or financial papers to those who decide the case, and use authenticated downloads where the tool provides them.

**Clean up on closing.** Before closing, check the list is complete, remove duplicates and apply your retention period. Files that are no longer needed are a risk with no benefit.

## Five questions for your team

- For a case chosen at random, can an agent who has never seen it find all the evidence within two minutes?
- How often are customers asked to send something again?
- Do technicians or drivers keep customer photos on their own phones?
- What happens to a file that is too large for your support tool?
- Who can open a copy of a customer's identity document today?

## What good looks like

The case shows five items required and four received, with the missing one named. Files arrive through a link or a connected channel, and nobody copies them across. A new agent can take over mid-case. When a supplier asks for proof, it is sent the same hour. Closed cases keep what policy requires and nothing more.

The customer's side of this problem is described in [why customers are asked to repeat their details](/insights/why-customers-are-asked-to-repeat-their-details/).

## Where Mellorca fits

Mellorca connects messaging, email, field forms and storage to the case record and sets up the checklists and access rules around it, through [systems implementation and integration](/services/systems-implementation-integration/). For related reading, see [sales and customer operations](/topics/sales-and-customer-operations/).

## Practical next actions

1. Pick ten recently closed cases and find every item of evidence. Note where each one was and how long it took.
2. Write the evidence checklist for your two most common case types.
3. Set up one upload route for customers and one for field staff, both carrying the case number.
4. Test what your support tool does with an oversized file, and tell customers the limit.
5. Restrict access to sensitive documents and turn on authenticated downloads if available.
6. Set a retention period for closed cases and apply it to the oldest batch first.

## Common questions

### Can we keep using WhatsApp for photos?

Yes, if the messages reach the case. A business account connected to the support tool keeps the customer's habit and removes the copying. Personal phones should not be the place where evidence is stored.

### Are digital photos accepted as evidence?

South African law does not exclude information merely because it is electronic. The weight given to it depends partly on how reliably it was stored and how its integrity was kept. Ask an attorney about any specific dispute.

### Should we attach files or link to them?

Attach what was sent to you for the case, so that it stays with the record. Link to documents that have their own controlled home, so that you do not end up with several versions.

*Method note: the distributor and case number are illustrative. Product limits are taken from the vendor pages cited and may change. Legal references are summaries, not legal advice.*
