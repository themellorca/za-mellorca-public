---
hub: patterns
record_id: PAT-215
slug: when-document-approval-happens-outside-the-document-system
title: When Document Approval Happens Outside the Document System
description: Files sit neatly in a library, but approvals arrive by email, chat and paper. When an auditor asks which version was approved and by whom, the answer has to be rebuilt.
lead: Files sit neatly in a library, but approvals arrive by email, chat and paper. When an auditor asks which version was approved and by whom, the answer has to be rebuilt.
category: Knowledge, Documents & Information Retrieval
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Knowledge, Documents & Information Retrieval
pattern_family: Knowledge, Documents & Information Retrieval
observable_condition: Documents are kept in a library, but approvals are given by email reply, chat message, voice note or a tick on paper, so nobody can easily show which version was approved.
primary_identification: Detached approval: approval is treated as a conversation about a document rather than a recorded state of a specific version in the document system.
commercial_value_dimensions: Compliance and audit effort, customer confidence, operational consistency and management time
sources:
  - Require approval of items in a list or library - Microsoft Support | https://support.microsoft.com/en-us/office/require-approval-of-items-in-a-list-or-library-cd0761c4-8c3f-4ea2-9435-13c28aa23d08
  - Enable and configure versioning for a list or library - Microsoft Support | https://support.microsoft.com/en-us/office/enable-and-configure-versioning-for-a-list-or-library-1555d642-23ee-446a-990a-bcab618c7a37
  - Get started with Power Automate approvals - Power Automate | https://learn.microsoft.com/en-us/power-automate/get-started-approvals
related:
  - Why can nobody find the document they know exists? | /patterns/why-can-nobody-find-the-document-they-know-exists/
  - The Cost of Knowledge That Cannot Be Found at the Point of Work | /patterns/the-cost-of-knowledge-that-cannot-be-found-at-the-point-of-work/
  - When business knowledge lives in inbox history | /patterns/when-business-knowledge-lives-in-inbox-history/
summary: Files sit neatly in a library, but approvals arrive by email, chat and paper. When an auditor asks which version was approved and by whom, the answer has to be rebuilt.
layout: plain
---
## Observable condition

A food manufacturer in George keeps its specifications, cleaning procedures and supplier agreements in a cloud document library. The library is tidy. Folders are clear, and most staff know where to look.

Approval is a different story. When a production supervisor updates a cleaning procedure, they save it in the library and then send it to the quality manager by email. The quality manager replies "looks fine, go ahead" from a phone. Sometimes the approval comes as a voice note on WhatsApp. Sometimes it is a tick on a printed copy that ends up in a lever-arch file in the office. A week later, a second edit is made to the same document, and nobody is sure whether the version on the shared screen is the one that was approved or the one after it.

When a retail customer's auditor asks to see the approved version of a procedure and evidence of who approved it and when, someone spends an afternoon searching through inboxes and chat history.

## Realisation

The realisation is that a document and its approval are two halves of one record. When the document lives in the system but the approval lives in an inbox, a chat thread or a paper file, the business holds the content without the authority behind it. Anyone can see what a document says. Nobody can easily prove which version was signed off, by whom, and whether it has changed since.

For many documents that gap does not matter. For procedures, specifications, price lists, contracts and policies, it does. These are the documents that people act on, that customers and auditors ask about, and that the business may later need to defend.

**Realisation prompt:** choose one document your staff must follow. Could you show, in under five minutes, the approved version and the record of its approval?

## Identification

This is a pattern of detached approval. The visible symptom is approvals scattered across email, chat and paper. The common assumption is that the document system is working because the files are well organised. The structural cause is that approval is treated as a conversation about the document rather than a state of the document, so the system never knows whether a file is draft, approved or superseded.

It is related to [why teams keep chasing sign-off](/patterns/why-teams-keep-chasing-sign-off/), which looks at the delay of waiting for approval. This pattern looks at what happens after the approval is given: where it is recorded and whether it stays attached to the right version.

## Diagnosis

- **No approval status on documents.** The library cannot distinguish a draft from an approved version, so everyone sees the latest edit.
- **Approvals travel through personal channels.** Email and chat feel quick, but they record the decision in the approver's inbox, not alongside the file.
- **Edits after approval are invisible.** Without version control linked to approval, a change made the next day silently replaces the approved text.
- **Nobody defines which documents need approval.** Every document is treated the same, so either everything is chased or nothing is.
- **Evidence is rebuilt on demand.** When an auditor or customer asks, the record has to be assembled from fragments.

## Commercial impact

The commercial value at stake is compliance, customer confidence, operational consistency and management time.

Compliance and audit effort rise. Food safety, quality and contractual audits usually expect controlled documents. Reconstructing approval evidence from inboxes takes time and may not satisfy an auditor.

Customer confidence is at risk. Retail and corporate customers increasingly expect suppliers to show controlled procedures. A supplier that cannot do so may face corrective actions or lose preferred status.

Operational consistency weakens. When staff cannot tell the approved procedure from a draft, they may follow the wrong one. In production, that can affect product quality or safety.

Management time is consumed. Approvers are asked the same question repeatedly, and quality staff spend hours assembling evidence that a well-designed process would hold automatically.

## Common misidentification

The usual misreading is that approvers need to be more disciplined about replying in writing. Written replies in email are still separated from the document.

A second is to add a signature block to every document. A typed name on a page is not evidence that the person approved that version.

A third is to assume an electronic signature platform is required for everything. Formal signatures matter for contracts, but most internal documents need a recorded approval, not a signing ceremony.

## Possibility

The possibility is a document library that knows the status of its own documents. Drafts are visible to editors and approvers, approved versions are visible to everyone else, and every approval is stored with the version it applies to. When someone edits an approved document, it returns to draft until it is approved again.

Many South African businesses already have these features. [Microsoft's guidance on requiring approval in a SharePoint list or library](https://support.microsoft.com/en-us/office/require-approval-of-items-in-a-list-or-library-cd0761c4-8c3f-4ea2-9435-13c28aa23d08) describes pending, approved and rejected statuses, and settings that control who can see drafts. [The versioning guide](https://support.microsoft.com/en-us/office/enable-and-configure-versioning-for-a-list-or-library-1555d642-23ee-446a-990a-bcab618c7a37) explains how version history lets you view and restore earlier versions, and how approval status appears in that history. [Power Automate approvals](https://learn.microsoft.com/en-us/power-automate/get-started-approvals) can route a document to the right approvers, who respond from Outlook, Teams or the approvals centre, so the decision is captured in the process rather than in a reply.

## Intervention

Start by deciding which documents need controlled approval. Procedures, specifications, policies, price lists and customer-facing templates are common candidates. Many other files do not need it.

Move those documents into a library with versioning and approval switched on. Agree who approves each document type and who may see drafts.

Replace approval by email or chat with a request raised from the document itself, so the decision is recorded against the version. Make it the rule that a document edited after approval returns to draft.

Finally, test the result the way an auditor would: pick a document and ask for its approved version and approval record. If it takes more than a few minutes, refine the setup.

## Practical next actions

1. List the document types that staff must follow or customers may audit, and mark which need controlled approval.
2. Name an approver for each controlled document type and agree who may see drafts.
3. Switch on versioning and content approval in the library that holds those documents.
4. Stop accepting approvals by chat or voice note for controlled documents, and raise approval requests from the document instead.
5. Make edits to an approved document return it to draft until it is approved again.
6. Run a mock audit each quarter by retrieving the approved version and approval record of three random documents.

## Common questions

### Does every document need formal approval?

No. Controlled approval is worth the effort for documents people must follow or that customers and auditors may ask about. Working notes and drafts can stay uncontrolled.

### Is an email approval not good enough?

An email shows that someone agreed to something, but it is stored apart from the document and does not show whether the file changed later. Recording the approval against the version removes that doubt.

### Will approvals slow down our work?

They need not. Routing a request to a named approver with a mobile response is often faster than chasing replies, provided only documents that genuinely need approval are included.

## Diagnostic questions

- Where is the record of the last approval for your most important procedure?
- Can staff tell an approved document from a draft by looking at it in the library?
- What happens to an approved document when someone edits it the next day?
- How long did it take to answer the last auditor or customer request for approval evidence?
- Which approvers regularly approve documents from chat or voice notes?

## Bottom line

A well-organised document library is only half a control if approvals happen somewhere else. Keeping approval status, approver and version together turns documents into records the business can rely on and defend. The change is less about new tools and more about deciding which documents matter and recording approval where the document lives.

## Article summary

If approvals for your procedures, specifications or policies sit in email and chat, your business holds the content without the proof behind it. Linking approval to the document version reduces audit effort, protects customer confidence and helps staff follow the right version. Our work on [security, access and compliance operations](/topics/security-access-and-compliance/) and our [business automation](/services/business-automation/) service cover this kind of control. If this is familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about how your approvals are recorded.
