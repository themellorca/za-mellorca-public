---
hub: discovery
record_id: DISC-074
slug: contract-folders-full-of-duplicates-and-unsigned-drafts
title: Contract folders full of duplicates and unsigned drafts
description: Seven copies of one agreement, two marked final, one actually signed. How to separate executed contracts from drafts before a new contract tool inherits the mess.
lead: Seven copies of one agreement, two marked final, one actually signed. How to separate executed contracts from drafts before a new contract tool inherits the mess.
category: Contracts & Obligation Management
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: Contracts & Obligation Management
problem_domain: Contracts & Obligation Management
problem_owner: Legal adviser, contracts administrator or commercial manager responsible for the contract repository
budget_owner: General counsel, financial director or managing director
sources:
  - Plan document versioning, content approval, and check-out controls in SharePointServer - SharePoint Server | https://learn.microsoft.com/en-us/sharepoint/governance/versioning-content-approval-and-check-out-planning
  - Declare records by using retention labels | https://learn.microsoft.com/en-us/purview/declare-records
  - Has my envelope been signed? | https://www.docusign.com/blog/dsdev-has-my-envelope-been-signed
related:
  - Contract details typed again into the CRM and the ERP, and why the copies drift | /discovery/contract-details-typed-again-into-the-crm-and-the-erp/
  - Business users cannot see contract status without asking legal | /discovery/business-users-cannot-see-contract-status-without-asking-legal/
  - Revenue recognition that starts from the invoice instead of the signed contract | /discovery/revenue-recognition-that-starts-from-the-invoice-instead-of-the-signed-contract/
summary: Seven copies of one agreement, two marked final, one actually signed. How to separate executed contracts from drafts before a new contract tool inherits the mess.
layout: plain
---
A Johannesburg property group decides to tidy up its contracts. The legal adviser opens the shared Contracts folder and searches for the cleaning services agreement with its largest supplier. There are seven files. Two are called "final". One is called "final v2 signed". One is a scanned PDF with no signature on the last page. Two are tracked-changes drafts, one from each side of the negotiation. And one, the only copy with both signatures, sits in a subfolder called "Old". Nobody can say with confidence which version the business is actually bound by without opening each one.

This is what most contract repositories look like after a few years of growth: not missing contracts, but too many copies of them, with nothing to separate the signed agreement from the drafts that led to it.

## The problem in plain language

A contract repository should answer one question reliably: what is the agreement we signed? When the same folder holds working drafts, counterparty mark-ups, unsigned "final" versions, duplicate uploads and the executed copy, that question takes an hour instead of a minute, and the answer is sometimes wrong. People pick the most recent-looking file, which is often a draft. Finance pays against a rate in an unsigned version. Operations follows a service level that was negotiated away.

## What the business is actually trying to solve

Businesses searching for this usually describe a clean-up: removing duplicate contracts, finding the signed version, organising the contract folder. The lasting need is different. It is a rule that only executed agreements count as records, a clear status on every file, and a separate place for work in progress, so the repository stays clean after the clean-up.

## Evidence and system mechanism

Document libraries already separate drafts from published versions if they are set up to. Microsoft's guidance on [planning versioning, content approval and check-out in SharePoint](https://learn.microsoft.com/en-us/sharepoint/governance/versioning-content-approval-and-check-out-planning) describes major and minor versioning, in which minor versions such as 1.1 are drafts and major versions such as 2.0 are published. It explains that any user with read permission can view major versions, while viewing minor versions can be limited to people who edit, and that content approval holds a document in a pending status until an approver makes it available. The page is written for SharePoint Server, so check which of these settings your own document library offers. Without these settings, every save looks the same to the reader.

Signed agreements can also be locked. Microsoft Purview's guidance on [declaring records with retention labels](https://learn.microsoft.com/en-us/purview/declare-records) explains that a retention label can mark a document as a record, that labels can be applied manually or automatically to SharePoint and OneDrive content, and that labelling actions are written to the audit log. Marking the executed agreement as a record is a clear, searchable signal that this is the copy that counts.

E-signature platforms define "signed" precisely. Docusign's developer article on [checking whether an envelope has been signed](https://www.docusign.com/blog/dsdev-has-my-envelope-been-signed) explains that a completed envelope means all relevant signers have signed and copies have been sent, and that applications should rely on the envelope's overall status rather than on a single signer finishing. A file named "final signed" proves nothing; a completed envelope does.

## Problem owner and why now

The practical owner is the legal adviser, contracts administrator or commercial manager who looks after agreements. The budget owner is usually the general counsel where one exists, or the financial director or managing director.

The trigger is usually a legal operations change: introducing a contract management tool, moving files from a shared drive to SharePoint, preparing for due diligence, or simply appointing someone to run contracts properly. Each of these forces the business to load "the contracts" into something new, and that is when it discovers it does not know which files those are. Migrating a messy folder into a new tool only moves the mess.

## Economic consequence

The time cost is the most visible: every question about terms starts with a search for the right file. The financial cost is less visible. Invoices are checked against draft rates. Renewals are negotiated from the wrong baseline. A dispute arises and the business presents an unsigned version, weakening its position. In a sale or funding round, due diligence takes longer and costs more because advisers must establish which agreements are actually in force. The related problems of finding agreements at all and keeping amendments together are covered in [why signed agreements end up scattered](/discovery/why-signed-agreements-end-up-scattered-and-how-to-gather-them/) and [contract amendments filed apart from the agreement they change](/discovery/contract-amendments-filed-apart-from-the-agreement-they-change/).

## Root cause

The first cause is that drafting and filing happen in the same place. People negotiate in the repository, so every round of changes adds a file.

The second cause is that status is carried in file names. "Final", "signed", "v3 clean" and "FINAL FINAL" are informal labels that nobody enforces, and they drift from the truth as soon as someone saves another copy.

The third cause is that the executed copy arrives from outside. When an e-signature platform or a counterparty returns the signed agreement, it lands in an inbox and is saved wherever the recipient chooses, sometimes alongside the drafts and sometimes not at all. The same pattern appears with internal documents, as described in [employees cannot tell which version of a procedure is current](/discovery/employees-cannot-tell-which-version-of-a-procedure-is-current/).

## Practical intervention

Separate working space from the record. Keep drafts and negotiation copies in a working area per deal or per counterparty. The repository holds only executed agreements and their signed amendments.

Define what counts as executed. For e-signed agreements, the record is the copy downloaded from the platform once the envelope is completed. For wet-ink agreements, it is a full scan with every signature page. Nothing else goes into the record library.

Use status fields, not file names. Give each record a few required fields: counterparty, agreement type, status (active, expired, terminated), start date, end date and a link to the signing evidence. Lock executed agreements as records so they cannot be overwritten.

Automate the arrival of signed copies. Where an e-signature platform is used, route completed agreements straight to the record library when the envelope status is completed, rather than relying on someone to download and save them.

Clean up once, in order. Start with active agreements by value, identify the executed copy for each, move it to the record library and archive the rest. Do not migrate drafts into a new contract tool.

## Diagnostic questions

- For your ten largest supplier agreements, can you find the signed copy in under two minutes?
- Does your contract folder contain drafts and executed agreements side by side?
- How does a signed agreement get from the e-signature platform or inbox into the repository?
- Is the status of each agreement recorded in a field or only in the file name?
- Are you planning to move contracts into a new tool, and what will you move?

## What good looks like

The record library holds one executed copy of each agreement, with its signed amendments, locked against change and tagged with a few status fields. Drafts live elsewhere and are archived when the deal closes. Signed copies arrive automatically from the e-signature platform. Anyone with access can find the binding version of an agreement in a minute, and a new contract tool starts from a clean set.

## Where Mellorca fits

Mellorca helps businesses design the record library, set versioning and record labels, and connect e-signature platforms so signed copies file themselves, through [systems implementation and integration](/services/systems-implementation-integration/). More on removing repetitive document handling sits under our [manual work and admin](/topics/manual-work-and-admin/) topic.

## Practical next actions

1. List your active agreements by value and pick the top twenty.
2. For each, identify the executed copy and confirm every signature page is present.
3. Create a separate record library that accepts only executed agreements, with required status fields.
4. Turn on major and minor versioning in working areas so drafts are clearly marked.
5. Route completed e-signature envelopes directly into the record library.
6. Archive duplicates and drafts once the executed copy is filed, and repeat for the remaining agreements.

## Common questions

### Should we delete the old drafts?

Not straight away. Archive them in a separate location, because negotiation history can matter in a dispute, and agree a retention period with your legal adviser before anything is deleted.

### What if we cannot find a signed copy at all?

Ask the counterparty for their executed copy, or check the e-signature platform's history. If no signed copy exists, treat the agreement as a risk and decide with legal whether to re-sign it.

### Do we need a contract management system to fix this?

No. A well-configured document library with versioning, required fields and record labels is enough for many smaller businesses. A dedicated system helps later, and it works far better when it starts from a clean set.

*Method note: the scenario is illustrative and not drawn from a specific client. Versioning and approval behaviour comes from Microsoft's SharePoint planning guidance, record labels from Microsoft Purview documentation, and envelope completion from Docusign's developer article. This article is not legal advice. No cost figures are claimed.*
