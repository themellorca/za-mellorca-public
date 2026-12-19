---
hub: discovery
record_id: DISC-062
slug: why-the-non-standard-clauses-you-agreed-to-vanish-after-signature
title: Why the non-standard clauses you agreed to vanish after signature
description: A negotiated liability cap or special termination right gets signed and then disappears into a PDF. How to record contract deviations so they stay visible when suppliers are consolidated.
lead: A negotiated liability cap or special termination right gets signed and then disappears into a PDF. How to record contract deviations so they stay visible when suppliers are consolidated.
category: Contracts & Obligation Management
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Contracts & Obligation Management
problem_domain: Contracts & Obligation Management
problem_owner: Legal operations lead or commercial manager
budget_owner: CFO, General Counsel or COO
sources:
  - Contract Playbook: How to Build and Implement One | https://www.docusign.com/blog/contract-playbook-guide
  - Contract Standardization: From Chaos to Consistency - Ironclad | https://ironcladapp.com/resources/articles/contract-standardization
  - Manage contracts using a Microsoft 365 solution | https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/solution-manage-contracts-in-microsoft-365
related:
  - When payment terms agreed in a contract never reach the finance system | /discovery/when-payment-terms-agreed-in-a-contract-never-reach-the-finance-system/
  - Revenue recognition that starts from the invoice instead of the signed contract | /discovery/revenue-recognition-that-starts-from-the-invoice-instead-of-the-signed-contract/
  - Nobody owns the obligations that start after a contract is signed | /discovery/nobody-owns-the-obligations-that-start-after-a-contract-is-signed/
summary: A negotiated liability cap or special termination right gets signed and then disappears into a PDF. How to record contract deviations so they stay visible when suppliers are consolidated.
layout: plain
---
A Johannesburg logistics group decides to cut its forty-odd transport and warehousing suppliers down to twelve. Procurement builds a comparison sheet from the standard contract template: rates, payment terms, notice periods. Three weeks into the exercise, an operations manager mentions that one carrier agreed two years ago to carry uncapped liability for temperature-controlled loads, a concession that took months to negotiate. Nobody on the consolidation team knew. The clause is on page fourteen of a signed PDF, and the replacement carrier on the shortlist has the standard cap.

## The problem in plain language

Most businesses start contracts from a template. During negotiation, some terms move: a longer payment period for a large customer, a higher liability cap from a supplier, a special right to terminate if a key person leaves, a price-review mechanism tied to a particular index. These changes are approved, often after real argument, and then signed. After that, they usually exist only inside the document. The contract system, if there is one, records the counterparty, value and end date. It does not record that this agreement departs from the standard on five points, or what those points are. The organisation knows it agreed to something unusual only for as long as the people who negotiated it remember.

## What the buyer is actually trying to solve

The legal operations lead or commercial manager asking about this wants a short list of answers on demand. Which of our agreements are not on standard terms? On which clauses do they differ? Who approved each difference, and why? When a supplier is being replaced, renewed or merged into a group agreement, what do we lose or gain? The search phrasing varies, from "track contract deviations" to "non-standard terms report", but the underlying need is the same: deviations should be data, not just text.

## Evidence and system mechanism

### Deviations are expected and approved before signature

Contract tools are built around the idea that standard language will be negotiated. Docusign's [contract playbook guide](https://www.docusign.com/blog/contract-playbook-guide) describes playbooks that set out preferred clauses, fallback positions, approval workflows and negotiation boundaries, with escalation thresholds for key terms and clear ownership of who approves each clause or deviation. In other words, the approval of a deviation is a designed step in the process. The playbook says what may be agreed and who must sign it off.

### The approval record and the contract record are often different things

Ironclad's article on [contract standardisation](https://ironcladapp.com/resources/articles/contract-standardization) separates templates, clause libraries and playbooks, and recommends tracking how often reviewers depart from standard positions, because that data shows whether the standards still reflect reality. It also notes that standardised metadata and clause tagging let a business report across its portfolio. The implication is that a deviation is only reportable if someone captured it as structured information. If the approval happened in an email or a comment thread on a draft, the decision record and the signed agreement drift apart once the deal closes.

### Extracting fields is possible, but someone has to choose them

Microsoft's guidance on [managing contracts with Microsoft 365](https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/solution-manage-contracts-in-microsoft-365) shows a document processing model that identifies contract files and extracts specific fields, such as client, contractor and fee amount, into a list that stakeholders review. The same approach can capture deviations, but only if the business defines which fields matter. A model trained to pull out the counterparty and value will not report a changed indemnity unless that is one of the fields it is asked to find.

## Why this becomes urgent

Supplier consolidation is the clearest trigger. When a business reduces its supplier base, it compares agreements and chooses which to keep. Comparisons built from the template miss the negotiated terms that make one agreement more or less valuable than another. Other triggers include an acquisition, where the buyer inherits contracts with unknown concessions; a dispute, where the business discovers it agreed to something it cannot now honour; and an audit or insurance renewal that asks which contracts expose the business to uncapped liability.

## Economic consequence

Invisible deviations cut both ways. A favourable concession, such as a higher supplier liability cap or extended payment terms, can be given up without anyone noticing when the supplier is replaced. An unfavourable one, such as a most-favoured-customer pricing promise or a broad termination right granted to a customer, can surface at the worst moment. Legal and commercial staff spend hours reopening signed documents to answer questions that should take minutes. Negotiators repeat old arguments because they cannot see what was agreed before with the same counterparty. Insurance and risk reviews rely on assumptions rather than facts.

## Root cause

- **Approval happens outside the contract record.** Deviations are agreed in email, chat or document comments, and the decision is not attached to the signed agreement.
- **Metadata stops at the basics.** The repository records parties, dates and value, not the clauses that differ from the template.
- **No agreed list of clauses that matter.** Without a short list of tracked clause types, there is nothing to compare against.
- **Negotiation and administration are separate jobs.** The person who negotiates moves on to the next deal, and the person who files the contract does not know what was unusual about it.
- **Legacy agreements predate any standard.** Older contracts were never reviewed against the current template.

## What good looks like

The business keeps a short list of tracked clause types, for example liability cap, indemnity, payment terms, termination rights, price review, exclusivity and data protection. Every signed agreement carries a field for each, marked as standard or non-standard, with a one-line summary of the agreed position. The approval decision, including who approved it and the reason, is linked to that field. A simple report lists all non-standard positions by counterparty and clause type. When suppliers are consolidated, the comparison sheet is built from this record, so negotiated concessions appear next to rates and notice periods.

This complements related problems on finding text in contracts: [finding one clause across all your contracts](/discovery/why-finding-one-clause-across-all-your-contracts-takes-legal-days/), [amendments filed apart from the agreement they change](/discovery/contract-amendments-filed-apart-from-the-agreement-they-change/) and [contract terms that never reach billing](/discovery/when-contract-terms-never-make-it-into-the-billing-rules/). Here the focus is on capturing the deviation at the moment it is approved, so that searching later is rarely needed.

## Diagnostic questions

- Can you list, today, every supplier agreement with a liability cap different from your template?
- Where is the approval for a non-standard clause recorded, and is it linked to the signed contract?
- Does your contract register have any field that shows whether an agreement departs from standard terms?
- When you last replaced a supplier, did the comparison include negotiated concessions?
- Who would know about an unusual clause if the negotiator left tomorrow?

## Practical next actions

1. Agree a list of six to ten clause types that matter commercially, and add a standard or non-standard field for each to your contract register.
2. Change the approval step so that every approved deviation is recorded against the agreement with a short summary, the approver and the reason.
3. Review the agreements in scope for supplier consolidation first, and capture their deviations before any comparison is built.
4. Extend any document extraction or intake form to ask for the tracked clause fields, not only parties, dates and value.
5. Produce a quarterly report of non-standard positions by clause type, and use it to decide whether the template or playbook needs updating.
6. Make the deviation summary part of the handover pack whenever a contract owner changes.

## Where Mellorca fits

Mellorca helps commercial and legal teams define what to capture, review existing agreements and connect contract records to procurement and finance systems. This often starts with a [digital systems audit](/services/digital-systems-audit/) of how contracts are stored and approved, followed by changes to the intake and approval workflow.

## Method note

This article draws on Docusign and Ironclad guidance on playbooks, clause libraries and deviation tracking, and on Microsoft's documented contract management solution for field extraction. Vendor guidance describes how tools can work, not how any particular business uses them. The opening example is illustrative.
