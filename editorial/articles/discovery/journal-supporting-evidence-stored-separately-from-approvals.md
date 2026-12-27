---
hub: discovery
record_id: DISC-136
slug: journal-supporting-evidence-stored-separately-from-approvals
title: Journal approvals in one place, supporting evidence somewhere else
description: The journal was approved in the ledger, but the calculation and the email behind it sit in a shared drive. Keep evidence with the approval so audits stop turning into searches.
lead: The journal was approved in the ledger, but the calculation and the email behind it sit in a shared drive. Keep evidence with the approval so audits stop turning into searches.
category: Finance Close & Reconciliation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance Close & Reconciliation
problem_domain: Finance Close & Reconciliation
problem_owner: Financial controller or finance manager
budget_owner: CFO or financial director
sources:
  - Working with general journals to post directly to G/L - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/ui-work-general-journals
  - Record keeping - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/record-keeping/
related:
  - Accrual inputs arrive in a different format from every department | /discovery/accrual-inputs-arrive-in-a-different-format-from-every-department/
  - Month-end close tasks that live in personal checklists | /discovery/close-tasks-tracked-in-personal-checklists/
  - Reconciliation exceptions that sit unresolved because nobody owns them | /discovery/reconciliation-exceptions-sit-unresolved-because-nobody-owns-them/
summary: The journal was approved in the ledger, but the calculation and the email behind it sit in a shared drive. Keep evidence with the approval so audits stop turning into searches.
layout: plain
---
The audit fieldwork at a Pretoria professional services firm has reached manual journals. The auditor picks twenty-five entries from the year and asks for support. Every journal was approved in the accounting system, so the approval trail is clean. The support is another matter. One accrual calculation is in a workbook on a shared drive, in a folder named after the accountant who has since left. A reclassification was agreed in an email between the financial manager and a partner. A provision was based on a lawyer's letter saved in someone's downloads. Finding the evidence for twenty-five journals takes the finance team most of a week, and for three of them it cannot be found at all.

The firm did approve its journals. What it did not do was keep the reason for each journal next to the approval.

## The problem in plain language

A manual journal has two parts: the entry itself and the evidence that justifies it, such as a calculation, an agreement, an invoice, a contract or an email. In many finance teams the entry and its approval live in the accounting system, while the evidence lives wherever the preparer happened to save it. At the moment of approval this seems harmless, because the approver may have seen the evidence in an email or on screen. Months later, when an auditor, a new controller or a tax enquiry asks why the entry was made, the link has been lost and must be rebuilt from memory and searches.

## What finance leaders are actually trying to solve

Controllers put it as "audit support takes forever", "we approve journals but cannot always prove why" or "the evidence is somewhere on the drive". What they want is for every manual journal to carry its own support, so that anyone with access to the entry can see why it was made and what the approver relied on, without asking the person who prepared it.

## How accounting systems keep evidence with entries

Accounting systems generally allow this already. Microsoft's guide to [working with general journals in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-work-general-journals) describes adding links that give context to journal transactions. When the journal is posted, the links are copied to the posted journal and the ledger entries it creates. The documentation gives the example of linking to expense receipts kept on a company SharePoint site so that an auditor can quickly get to the receipt files. The same page describes background checks that validate journal batches before posting. The feature is simple; what is often missing is the rule that every manual journal must use it before approval.

There is also a legal reason to care in South Africa. The South African Revenue Service's [record-keeping guidance](https://www.sars.gov.za/businesses-and-employers/record-keeping/) says a person must keep records, books of account or documents, generally for five years from the date a return is submitted, kept in their original form, in an orderly fashion and in a safe place, and open for inspection, audit or investigation by SARS. It notes that keeping records in a different form, or electronic records outside South Africa, requires SARS authorisation. Evidence scattered across personal folders and inboxes is hard to describe as orderly, and it tends to disappear when people leave.

## Why this becomes urgent

Close-cycle pressure is a common trigger. When management wants a faster close, journals are prepared and approved quickly, and evidence is the step most easily postponed until "after the close", which often means never. An audit with a large sample of manual journals is the other trigger: the time spent searching becomes visible and is sometimes billed. A tax enquiry, a staff departure or a dispute about a past provision can all expose the same gap.

## The economic consequence

The direct cost is search time during audits and enquiries, often at the busiest point of the year. Audit fees can rise when support is slow or incomplete, and missing support can lead to audit adjustments or management letter points. There is a control cost as well: an approver who cannot see the evidence is approving on trust, which weakens the purpose of approval. The impact piece on [the audit cost of numbers that cannot be traced](/impact/untraceable-reporting-number-audit-cost/) sets out how these costs build up.

## The root cause

The root cause is that journal approval was designed as a sign-off on the entry, not on the entry and its evidence together. No rule says what support each type of journal needs, so preparers decide for themselves. Evidence is created in tools outside the ledger, such as spreadsheets and email, and nothing prompts anyone to attach or link it. Approvers approve what is in front of them. The broader point that audit evidence should come from the source system is made in [why audit evidence must be reproducible from the source system](/discovery/why-audit-evidence-must-be-reproducible-from-the-source-system/).

## A practical intervention

Define support by journal type. List the manual journal types you post, such as accruals, provisions, reclassifications, corrections, allocations and intercompany entries, and state the minimum evidence each needs: a calculation, a source document, an agreement or a reference to a system report.

Make evidence a condition of approval. Require that the evidence is attached or linked to the journal before it is submitted. Approvers check the evidence as part of approving and send back any journal without it.

Use one evidence location. Store supporting files in a single controlled library organised by period and journal number, not in personal folders. Links from the journal then point somewhere that will still exist after staff changes.

Reduce what needs evidence. Recurring journals with fixed amounts and system-generated entries need less manual support each month. Moving predictable entries into the system shrinks the evidence burden.

Test it before the auditor does. Each quarter, pick a handful of posted journals and check that someone unfamiliar with them can find and understand the support from the entry alone.

## Diagnostic questions

- For a manual journal posted six months ago, how long would it take to show an auditor why it was made?
- Can approvers see the supporting evidence inside the system when they approve?
- Is there a written rule for what support each type of journal needs?
- Where would a new controller look for the evidence behind last year's provisions?
- How many journals in your last audit sample needed support that took more than an hour to find?

## What good looks like

Every manual journal carries its evidence, attached or linked, before it is approved. Approvers review the support as part of approval. Supporting files live in one controlled location organised by period. Evidence requests during audits are answered from the system in minutes, and records meet the retention expectations that apply to the business.

## Where Mellorca fits

Mellorca helps finance teams set journal evidence rules, organise a controlled evidence library and configure attachment and approval steps in their accounting system, through [digital operations improvement](/services/digital-operations-improvement/). Related reading sits under our [security, access and compliance](/topics/security-access-and-compliance/) topic.

## Practical next actions

1. List the types of manual journal you post and write the minimum evidence each requires.
2. Create one controlled library for journal support, organised by period and journal number.
3. Change the approval rule so journals without attached or linked evidence are returned.
4. Brief approvers to review the evidence, not only the entry, before approving.
5. Move predictable recurring entries into system journals to reduce the support needed each month.
6. Each quarter, test five posted journals by asking someone else to find the support from the entry alone.

## Common questions

### Is a link to a file as good as attaching the file?

A link works if the target is in a controlled location that will not be moved or deleted. Links to personal folders or inboxes are fragile, so the location matters more than the method.

### Does every journal need the same amount of evidence?

No. A recurring fixed journal may need only its original agreement, while a one-off provision needs a full calculation and the documents behind it. Define support by journal type.

### How long should journal evidence be kept?

SARS guidance generally requires records to be kept for five years from the date a return is submitted, with longer periods in some situations. Your auditor or tax adviser can confirm what applies to your business.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. System features come from one vendor's documentation and other accounting systems offer similar features; record-keeping requirements are summarised from SARS guidance and are not tax advice. No cost figures are claimed.*
