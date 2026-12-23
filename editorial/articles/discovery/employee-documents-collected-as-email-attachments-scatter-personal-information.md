---
hub: discovery
record_id: DISC-231
slug: employee-documents-collected-as-email-attachments-scatter-personal-information
title: Why employee documents collected by email attachment get lost and exposed
description: Identity copies, bank letters and certificates land in HR inboxes and then live in many places at once. How to move collection into one controlled employee record.
lead: Identity copies, bank letters and certificates land in HR inboxes and then live in many places at once. How to move collection into one controlled employee record.
category: HR & Workforce Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: HR & Workforce Operations
problem_domain: HR & Workforce Operations
problem_owner: HR operations or people operations manager
budget_owner: HR director or COO
sources:
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
  - https://www.gov.za/sites/default/files/gcis_document/201409/a75-97.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/a75-97.pdf
related:
  - Probation and review dates in a spreadsheet: why decisions get missed | /discovery/probation-end-dates-in-hr-spreadsheets-leave-no-recorded-decision/
  - Why payroll keeps receiving late or incomplete employee changes | /discovery/payroll-receives-late-or-incomplete-employee-changes/
  - Training assignments that don't change when employees change roles | /discovery/training-assignments-not-updated-when-employees-change-roles/
summary: Identity copies, bank letters and certificates land in HR inboxes and then live in many places at once. How to move collection into one controlled employee record.
layout: plain
---
A security services company in Durban grows from 80 to 140 guards in six months after winning two new site contracts. Every new guard sends the same set of papers: a copy of their identity document, a PSIRA registration certificate, a bank confirmation letter, a tax number, a police clearance and sometimes a medical certificate. They arrive as photos and scans attached to emails, mostly sent to the HR administrator's own address, sometimes to the operations manager, and occasionally forwarded from a supervisor's phone. By the time an auditor from a client asks to see proof that every guard on site is registered, the HR team spends two days searching inboxes, downloads folders and a shared drive to put the pack together, and finds three guards whose certificates were never received.

Nobody in that business decided that email would be the employee filing system. It simply became one, one attachment at a time.

## The problem in plain language

When a business collects employee documents through email attachments, each document ends up in several places at once: the sender's sent items, the recipient's inbox, any forwarded copies, the laptop's downloads folder and, if someone remembers, an employee folder on a shared drive. None of those copies is clearly the official one. HR cannot easily tell which documents are missing for which person, which have expired, or who else has seen them. Identity numbers, bank details and health information sit in mailboxes that were never designed to protect them.

The symptoms are familiar: repeated requests to employees for documents they say they already sent, onboarding packs that are never quite complete, audit requests that turn into searches, and a growing unease about how many people can open a mailbox full of other people's identity documents.

## What HR managers are actually trying to solve

HR and people operations managers searching for a fix usually describe it as "we need one place for employee documents" or "we keep losing onboarding paperwork". Underneath that are three practical needs: know at a glance which required documents each employee has supplied, keep sensitive documents out of personal inboxes, and be able to produce a complete, current file when a client, auditor or the employee asks for it.

## Why email does not meet the legal duty

South African law does not ban email, but it sets duties that scattered attachments make hard to meet. Section 19 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf) requires a business to secure the integrity and confidentiality of the personal information in its possession by taking appropriate, reasonable technical and organisational measures against loss and unauthorised access. It goes further: the business must identify foreseeable risks, put safeguards in place and regularly verify that the safeguards work. That is difficult to do for an unknown number of copies spread across inboxes and laptops.

Section 14 of the same Act says records of personal information must not be kept longer than necessary for the purpose they were collected for, unless the law, a contract or another listed reason requires it. A business cannot apply a retention period to a document it cannot find, and copies in old email threads tend to outlive any retention decision.

Employment law adds its own record-keeping duty. Section 31 of the [Basic Conditions of Employment Act](https://www.gov.za/sites/default/files/gcis_document/201409/a75-97.pdf) requires every employer to keep a record of each employee's name and occupation, time worked and remuneration, and to keep it for three years from the last entry. Those records are typically built from the very documents arriving by email, so a weak collection process undermines a record the employer is obliged to keep.

## Why headcount growth makes it urgent

At twenty employees, one person can remember who sent what. At a hundred, with several people hiring at once and starters on different sites, memory stops working. Growth also brings new obligations from clients, such as proof of registration, clearance or training for every person placed on their site, and those requests expose missing documents quickly. Each new hire adds another set of sensitive attachments to more mailboxes, so the exposure grows with every intake.

## The economic consequence

The most visible cost is HR time spent chasing, searching and re-requesting documents. Less visible costs are delayed starts when a missing document holds up payroll or site placement, client penalties or lost contracts when compliance evidence cannot be produced, and the cost of responding to a security incident if a mailbox full of identity documents is compromised. Employees notice too: being asked for the same bank letter three times tells a new starter something about how the business runs.

## The root cause

The root cause is that collection and storage were never separated. Email is a reasonable way to tell someone a document is needed. It is a poor place to receive and keep it, because it has no structure for "which documents does this person still owe", no expiry dates, no access rules by role and no retention schedule. A second cause is the lack of a defined document list per role: if HR has not written down which documents each type of employee must provide, nobody can tell whether a file is complete. A third is that the work falls between functions: HR collects, payroll uses, operations needs proof for clients, and nobody owns the end-to-end record. These are the same forces described in our pattern on [information trapped in PDFs and email attachments](/patterns/why-important-information-stays-trapped-in-pdfs-and-email-attachments/).

## A practical intervention

Define the required documents by role. List, for each employee type, the documents needed at hire and which ones expire. A guard, a driver and an office administrator will each have different lists.

Give employees one upload route. Use the document upload feature of your HR system, or a secure form that saves directly into a restricted employee folder, so that documents arrive straight into the employee record instead of an inbox. Link the request to the onboarding workflow covered in our article on [onboarding that leaves HR chasing other departments](/discovery/employee-onboarding-leaves-hr-chasing-multiple-departments/).

Restrict access by role. Payroll needs bank details; site supervisors may need proof of registration; few people need identity documents. Set folder or record permissions to match.

Track completeness and expiry. Keep a simple status per employee and document type, with expiry dates and an automatic reminder before something lapses.

Clean up the inboxes. Once documents are filed in the employee record, delete the email copies according to a written retention rule, and tell staff not to email documents to personal addresses.

## Diagnostic questions

- Could HR list, within an hour, which current employees are missing a required document?
- How many mailboxes contain copies of employee identity documents or bank letters?
- Is there a written list of required documents for each role?
- Who decides when an employee document is deleted, and does it happen?
- Can you produce a complete compliance pack for one site without searching email?

## What good looks like

New employees upload documents once, through one route, straight into their record. HR sees which documents are outstanding and which expire soon. Access follows roles, not whoever happened to receive an email. Inboxes no longer hold sensitive attachments, and retention is applied consistently. A client or auditor request is answered with a report, not a search.

## Where Mellorca fits

Mellorca helps HR and operations teams design the document list, set up a single upload and filing route, connect it to onboarding and payroll, and build the completeness and expiry reporting, through [business automation and AI workflows](/services/business-automation-ai-workflows/). More on the security side of employee data sits under our [security, access and compliance](/topics/security-access-and-compliance/) topic.

## Practical next actions

1. Write down the required documents for each employee type, and mark which ones expire.
2. Count the mailboxes and shared folders that currently hold employee identity documents, bank letters or medical certificates.
3. Choose one upload route that files documents directly into a restricted employee record, and stop asking for documents by email.
4. Set access to employee documents by role and remove access for anyone who does not need it.
5. Build a completeness and expiry report, and review it weekly during periods of heavy hiring.
6. Agree a retention rule and delete email copies once documents are filed.

## Common questions

### Is it illegal to receive employee documents by email?

Not in itself. The issue is that the business must keep personal information secure and not hold it longer than necessary, which is hard to do when copies are spread across many inboxes.

### Do we need a full HR system to fix this?

Not always. A secure upload form that files into restricted folders, with a simple completeness tracker, solves much of the problem for a smaller business. An HR system becomes worthwhile as headcount and document types grow.

### What should happen to documents already sitting in email?

File the current, needed copies into the employee record, then delete the email copies under an agreed retention rule. Keep a short note of what was cleaned up and when.

*Method note: the security company scenario is illustrative, not a client case. Legal references are summarised from the Acts as published on the South African government website; take legal advice for decisions about specific records.*
