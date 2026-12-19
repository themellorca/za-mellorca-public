---
hub: discovery
record_id: DISC-428
slug: why-teams-recreate-documents-that-already-exist-somewhere-in-the-business
title: Why teams recreate documents that already exist somewhere in the business
description: Staff rebuild proposals, templates and reports from scratch because search does not surface the version that already exists. Why documents become unfindable, what an audit finding reveals, and how to fix it.
lead: Staff rebuild proposals, templates and reports from scratch because search does not surface the version that already exists. Why documents become unfindable, what an audit finding reveals, and how to fix it.
category: Knowledge & Document Operations
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Knowledge & Document Operations
problem_domain: Knowledge & Document Operations
problem_owner: Operations manager or information management lead
budget_owner: COO or CIO
sources:
  - Introduction to managed metadata - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/managed-metadata
  - Records management for documents and emails in Microsoft 365 | https://learn.microsoft.com/en-us/purview/records-management
related:
  - The same integration gets built twice when nobody can see it | /discovery/the-same-integration-gets-built-twice-when-nobody-can-see-it/
  - Why internal teams cannot find the APIs your business already has | /discovery/apis-exist-but-internal-teams-cannot-find-them/
  - Why teams cannot trace one business transaction across several systems | /discovery/teams-cannot-trace-a-business-transaction-across-systems/
summary: Staff rebuild proposals, templates and reports from scratch because search does not surface the version that already exists. Why documents become unfindable, what an audit finding reveals, and how to fix it.
layout: plain
---
A Pretoria engineering consultancy prepares about forty tender submissions a year. Each one needs a company profile, a health and safety statement, project references and CVs. A proposal writer searches the shared drive for "safety statement", gets 300 results with names like "H&S final", "H&S final JM edits" and "copy of H&S 2023", and decides it is quicker to write a new one. During an ISO surveillance audit, the auditor asks which safety statement is the approved version. The business finds five, all slightly different, and three of them have gone to clients.

## The problem in plain language

People recreate documents when finding the existing one takes longer than starting again, or when they cannot tell whether what they found is the right one. The cause is rarely laziness. Documents are saved in many places with inconsistent names. Search returns long lists without a way to narrow them down. Nothing marks a document as the approved version, so a found file still needs checking. Each new copy makes the next search worse, because there is one more near-identical file in the results.

## What the buyer is actually trying to solve

The operations or knowledge manager facing this wants staff to find and reuse approved material quickly, and wants the business to be able to show, when asked, which document is the controlled one. The search behind this problem is often phrased as "staff keep recreating documents", "too many versions of the same file" or "cannot find documents in SharePoint". After an audit finding, the question becomes sharper: how do we prove which version we use?

## Evidence and system mechanism

### Consistent metadata is what makes search narrow down

Microsoft's [introduction to managed metadata](https://learn.microsoft.com/en-us/sharepoint/managed-metadata) explains that when content across sites carries consistent metadata, it is easier to find information through search, and that search refiners let users filter results by that metadata. Term sets control which values people can apply and who can add new ones, and a term can have synonyms, so "H&S" and "health and safety" lead to the same place. The same page suggests metadata such as document purpose, author, approval date and responsible department. Without this, search can only match words in file names and content, which is how 300 results appear for a common phrase.

### Records controls separate the approved version from working copies

Microsoft Purview's documentation on [records management](https://learn.microsoft.com/en-us/purview/records-management) describes declaring an item as a record with a retention label. Once declared, restrictions apply: a locked record cannot be edited or deleted, extra activity is logged, and there is proof of disposition at the end of the retention period. A file plan brings the organisation's retention plan into the system. The useful point for this problem is the distinction itself. When the approved version of a document is marked as such, staff and auditors can tell it apart from drafts and copies.

## Why this becomes urgent

An audit finding is a common trigger. A quality, ISO, financial or client audit asks for the controlled version of a document, and the business cannot produce it with confidence. Other triggers include a client noticing conflicting statements across two submissions, a move to Microsoft 365 or another platform that copies the problem into a new place, rapid hiring that adds people who do not know where things live, and a plan to use AI assistants, which will surface every duplicate unless the content is cleaned up first.

## Economic consequence

The direct cost is labour: skilled staff rewriting documents that already exist, and reviewers checking new versions that did not need to be written. The quality cost is inconsistency. Clients receive different statements, prices or terms from the same business. The compliance cost appears at audit, where findings lead to corrective action plans, follow-up visits and, for certified businesses, risk to certification. Storage grows, migrations take longer, and any future search or AI tool has more noise to sort through.

## Root cause

- **No single home per document type.** Standard documents live wherever the last author saved them.
- **Names instead of metadata.** Status and version are carried in file names, which search cannot filter reliably.
- **No mark of approval.** Approved versions look the same as drafts and copies.
- **No owner for reusable content.** Nobody is responsible for keeping the company profile or safety statement current.
- **Copies never retired.** Old versions are not archived or removed when a new one is approved.

## What good looks like

Each reusable document type has one library, one owner and one approved current version. Documents carry a small set of required metadata, drawn from managed term sets, so search can filter by type, owner, status and date. The approved version is declared as a record or marked approved, and earlier versions are archived out of everyday search. Templates for common documents start from the approved content. Staff can find the current safety statement in under a minute, and an auditor can see when it was approved and by whom.

This is related to, but different from, [employees not knowing which procedure version is current](/discovery/employees-cannot-tell-which-version-of-a-procedure-is-current/) and [operational knowledge kept in personal folders](/discovery/operational-knowledge-kept-in-personal-folders/). Those focus on using the wrong content and on content no one can reach. This one is about the effort wasted recreating content that exists. Audit evidence questions are covered in [compliance evidence that depends on screenshots](/discovery/why-compliance-evidence-should-not-depend-on-screenshots/).

## Diagnostic questions

- For your five most reused documents, can staff find the approved version in under a minute?
- How many near-identical copies of each exist across drives and sites?
- Who owns each reusable document, and when was it last reviewed?
- Can search filter by document type and status, or only by words?
- If an auditor asked tomorrow, could you show which version is controlled?

## Practical next actions

1. List the twenty documents staff most often reuse or rebuild, and name an owner for each.
2. Count the copies of each across shared drives, SharePoint and email, and choose the approved version.
3. Create one library for reusable content with required metadata for type, owner, status and review date, using managed term sets.
4. Mark the approved versions as records or approved, and archive older copies out of everyday search.
5. Build templates from the approved content, so new documents start from it.
6. Set a review cycle for each owner and check search results for the top documents each quarter.

## Where Mellorca fits

Mellorca helps operations teams find their duplicated documents, design a simple metadata and library structure, and set up the records controls that show which version is approved. This sits within [digital operations improvement](/services/digital-operations-improvement/), often starting with a count of copies for the most reused documents.

## Method note

This article uses Microsoft SharePoint and Purview documentation because many South African businesses already store documents there. The same principles apply on other platforms. Records features depend on licensing. The opening example is illustrative.
